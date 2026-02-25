

import { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { RealtimeMetrics, SessionReportData, TranscriptEntry } from '../types';
import { generateSessionReport } from '../services/geminiService';
import { calculateVolume, createBlob, decode, decodeAudioData, resampleBuffer } from '../utils/audioUtils';

const FILLER_WORDS_REGEX = /\b(um|uh|ah|er|like|you know|so|actually|basically)\b/gi;
const TARGET_SAMPLE_RATE = 16000;


export const useConvoCoach = (
    onSessionEnd: (report: SessionReportData | null) => void,
    onStateChange: (state: 'idle' | 'connecting' | 'listening' | 'speaking' | 'error') => void
) => {
    console.log('🟢🟢🟢 useConvoCoach hook is being called/re-rendered');
    
    const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
    const [inProgressTranscript, setInProgressTranscript] = useState('');
    const [aiInProgressTranscript, setAiInProgressTranscript] = useState('');
    const [realtimeMetrics, setRealtimeMetrics] = useState<RealtimeMetrics>({
        pace: 0,
        fillerWords: 0,
        volume: 0,
    });

    const sessionRef = useRef<{ close: () => void; sendRealtimeInput?: (args: any) => void } | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const processorRef = useRef<ScriptProcessorNode | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const isSessionOpenRef = useRef(false);
    const sessionSeqRef = useRef(0);

    // Use ref to store transcript to avoid stale closures
    const transcriptRef = useRef<TranscriptEntry[]>([]);
    const currentInputTranscriptionRef = useRef('');
    const currentOutputTranscriptionRef = useRef('');
    const turnStartTimeRef = useRef(0);
    const userMessageFinalizedRef = useRef(false);
    // Throttle UI updates to reduce flicker
    const lastInputUiUpdateRef = useRef(0);
    const lastAiUiUpdateRef = useRef(0);
    const aiStreamingActiveRef = useRef(false);

    let nextStartTime = 0;

    const startSession = useCallback(async (systemInstruction: string, stream: MediaStream) => {
        // Increment session sequence to invalidate any in-flight older sessions
        const seq = ++sessionSeqRef.current;
        transcriptRef.current = [];
        setTranscript([]);
        setInProgressTranscript('');
        setAiInProgressTranscript('');
        setRealtimeMetrics({ pace: 0, fillerWords: 0, volume: 0 });
        currentInputTranscriptionRef.current = '';
        currentOutputTranscriptionRef.current = '';
        userMessageFinalizedRef.current = false;
        nextStartTime = 0;
        onStateChange('connecting');

        try {
            // Use Vite client-side env: variables must be prefixed with VITE_
            const apiKey = (import.meta as any).env?.VITE_API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY;
            if (!apiKey) {
                throw new Error("VITE_API_KEY (or VITE_GEMINI_API_KEY) is not set. Define it in a .env/.env.local file.");
            }
            const ai = new GoogleGenAI({
                apiKey,
                httpOptions: {
                    // Live audio preview models typically require v1alpha endpoints
                    apiVersion: 'v1alpha'
                }
            });

            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

            const sessionPromise = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: () => {
                        console.log('Session opened.');
                        if (seq !== sessionSeqRef.current) {
                            // Stale open event from a previous session; ignore
                            return;
                        }
                        isSessionOpenRef.current = true;
                        onStateChange('listening');
                        streamRef.current = stream;
                        sourceRef.current = audioContextRef.current!.createMediaStreamSource(streamRef.current);
                        // Smaller buffer for lower latency capture (CPU tradeoff)
                        processorRef.current = audioContextRef.current!.createScriptProcessor(1024, 1, 1);
                        analyserRef.current = audioContextRef.current!.createAnalyser();
                        analyserRef.current.fftSize = 256;

                        processorRef.current.onaudioprocess = (audioProcessingEvent: AudioProcessingEvent) => {
                            if (seq !== sessionSeqRef.current) return; // ignore late frames for stale session
                            const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                            setRealtimeMetrics((prev: RealtimeMetrics) => ({ ...prev, volume: calculateVolume(inputData) }));

                            const resampledData = resampleBuffer(inputData, audioProcessingEvent.inputBuffer.sampleRate, TARGET_SAMPLE_RATE);
                            const pcmBlob = createBlob(resampledData);

                            // Guard against sending when the session is not open
                            try {
                                if (isSessionOpenRef.current && sessionRef.current) {
                                    (sessionRef.current as any).sendRealtimeInput({ media: pcmBlob });
                                }
                            } catch (err) {
                                // Ignore sporadic send errors; teardown happens onclose/onerror
                                console.warn('Ignored audio frame send after close:', err);
                            }
                        };

                        sourceRef.current.connect(analyserRef.current);
                        analyserRef.current.connect(processorRef.current);
                        processorRef.current.connect(audioContextRef.current!.destination);

                        // Have AI (Leo) initiate the conversation with a short greeting
                        // Many Gemini realtime APIs require an explicit response.create event to start speaking
                        try {
                            const greet = "Start the conversation: You are Leo, a friendly conversation coach. Greet the user briefly and ask an opening question.";
                            (sessionRef.current as any)?.sendRealtimeInput?.({ response: { instructions: greet } });
                        } catch (e) {
                            console.warn('Could not trigger initial AI response automatically:', e);
                        }
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        if (seq !== sessionSeqRef.current) return; // ignore messages from stale sessions
                        
                        console.log('🔴 [WEBSOCKET] Message received:', message.serverContent);
                        console.log('🔴 Has input transcription?', !!message.serverContent?.inputTranscription);
                        console.log('🔴 Has output transcription?', !!message.serverContent?.outputTranscription);
                        console.log('🔴 Turn complete?', !!message.serverContent?.turnComplete);
                        
                        // Handle streaming of user's in-progress speech
                        if (message.serverContent?.inputTranscription) {
                            const text = message.serverContent.inputTranscription.text || '';
                            console.log('🟢 [USER SPEECH] Received chunk:', text);
                            currentInputTranscriptionRef.current += text;
                            console.log('🟢 [USER SPEECH] Total accumulated:', currentInputTranscriptionRef.current);
                            
                            // Throttle UI updates to ~8 fps to reduce flicker
                            const now = performance.now();
                            if (now - lastInputUiUpdateRef.current > 120) {
                                setInProgressTranscript(currentInputTranscriptionRef.current);
                                lastInputUiUpdateRef.current = now;
                            }
                
                            if (turnStartTimeRef.current === 0 && text.trim()) {
                                turnStartTimeRef.current = Date.now();
                            }
                
                            setRealtimeMetrics((prev: RealtimeMetrics) => ({
                                ...prev,
                                fillerWords: (currentInputTranscriptionRef.current.match(FILLER_WORDS_REGEX) || []).length,
                            }));
                        }
                
                        // Handle streaming of AI's in-progress speech
                        if (message.serverContent?.outputTranscription) {
                            const text = message.serverContent.outputTranscription.text || '';
                            console.log('🟣 [AI SPEECH] Received chunk:', text);
                            currentOutputTranscriptionRef.current += text;
                            console.log('🟣 [AI SPEECH] Total accumulated:', currentOutputTranscriptionRef.current);
                            
                            const now = performance.now();
                            // Update AI's in-progress transcript for display
                            if (now - lastAiUiUpdateRef.current > 100) {
                                setAiInProgressTranscript(currentOutputTranscriptionRef.current);
                                lastAiUiUpdateRef.current = now;
                            }
                        }
                        
                        // When turn is complete, finalize BOTH user and AI messages
                        if (message.serverContent?.turnComplete) {
                            console.log('\n🔥🔥🔥 ========== TURN COMPLETE ========== 🔥🔥🔥');
                            
                            const finalUserText = currentInputTranscriptionRef.current.trim();
                            const finalAiText = currentOutputTranscriptionRef.current.trim();
                            
                            console.log('🔥 USER FINAL TEXT:', finalUserText);
                            console.log('🔥 AI FINAL TEXT:', finalAiText);
                            console.log('🔥 CURRENT TRANSCRIPT LENGTH:', transcriptRef.current.length);
                            console.log('🔥 CURRENT TRANSCRIPT:', transcriptRef.current);
                            
                            // Create new array and add messages
                            const updatedTranscript: TranscriptEntry[] = [];
                            
                            // First copy all existing messages
                            for (const entry of transcriptRef.current) {
                                updatedTranscript.push(entry);
                            }
                            
                            // Add user message
                            if (finalUserText) {
                                const now = new Date();
                                const timestamp = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
                                updatedTranscript.push({ speaker: 'user', text: finalUserText, timestamp });
                                console.log('✓ Added user message');
                            }
                            
                            // Add AI message
                            if (finalAiText) {
                                const now = new Date();
                                const timestamp = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
                                updatedTranscript.push({ speaker: 'ai', text: finalAiText, timestamp });
                                console.log('✓ Added AI message');
                            }
                            
                            console.log('🔥 NEW TRANSCRIPT LENGTH:', updatedTranscript.length);
                            console.log('🔥 NEW TRANSCRIPT CONTENTS:', updatedTranscript);
                            console.log('🔥 UPDATING STATE NOW...');
                            
                            // Update ref first
                            transcriptRef.current = updatedTranscript;
                            console.log('🔥 REF UPDATED');
                            
                            // Force state update with new array reference
                            setTranscript([...updatedTranscript]);
                            console.log('🔥 setTranscript() CALLED!');
                            console.log('🔥🔥🔥 ===================================\n');
                            
                            // Reset for next turn
                            setInProgressTranscript('');
                            setAiInProgressTranscript('');
                            currentInputTranscriptionRef.current = '';
                            currentOutputTranscriptionRef.current = '';
                            userMessageFinalizedRef.current = false;
                            turnStartTimeRef.current = 0;
                        }
                
                        // Handle AI audio playback
                        const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                        if (base64Audio) {
                            onStateChange('speaking');
                            const audioBuffer = await decodeAudioData(
                                decode(base64Audio),
                                outputAudioContextRef.current!,
                                24000,
                                1,
                            );
                            const source = outputAudioContextRef.current!.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputAudioContextRef.current!.destination);
                
                            source.onended = () => onStateChange('listening');
                
                            nextStartTime = Math.max(nextStartTime, outputAudioContextRef.current!.currentTime);
                            source.start(nextStartTime);
                            nextStartTime += audioBuffer.duration;
                        }
                    },
                    onerror: (e) => {
                        if (seq !== sessionSeqRef.current) return;
                        console.error("Session error:", e);
                        isSessionOpenRef.current = false;
                        // Tear down audio processing promptly
                        if (processorRef.current) {
                            try { processorRef.current.onaudioprocess = null as any; } catch {}
                            try { processorRef.current.disconnect(); } catch {}
                        }
                        if (analyserRef.current) { try { analyserRef.current.disconnect(); } catch {} }
                        if (sourceRef.current) { try { sourceRef.current.disconnect(); } catch {} }
                        onStateChange('error');
                    },
                    onclose: () => {
                        if (seq !== sessionSeqRef.current) return;
                        console.log("Session closed.");
                        isSessionOpenRef.current = false;
                        // Tear down audio processing promptly
                        if (processorRef.current) {
                            try { processorRef.current.onaudioprocess = null as any; } catch {}
                            try { processorRef.current.disconnect(); } catch {}
                        }
                        if (analyserRef.current) { try { analyserRef.current.disconnect(); } catch {} }
                        if (sourceRef.current) { try { sourceRef.current.disconnect(); } catch {} }
                        sessionRef.current = null;
                    },
                },
                config: {
                    responseModalities: [Modality.AUDIO],
                    inputAudioTranscription: {},
                    outputAudioTranscription: {},
                    speechConfig: {
                        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
                    },
                    systemInstruction,
                },
            });
            const s = await sessionPromise;
            // Only adopt the session if this is still the active one
            if (seq === sessionSeqRef.current) {
                sessionRef.current = s as any;
            } else {
                // Stale session: close immediately to avoid leaks
                try { (s as any).close?.(); } catch {}
            }
        } catch (error) {
            console.error("Failed to start session:", error);
            onStateChange('error');
        }
    }, [onStateChange]);

    const stopSession = useCallback(async () => {
        // Invalidate any in-flight session and prevent new sends immediately
        sessionSeqRef.current++;
        isSessionOpenRef.current = false;
        onStateChange('idle');
        if (processorRef.current) {
            try { processorRef.current.onaudioprocess = null as any; } catch {}
            processorRef.current.disconnect();
        }
        if (analyserRef.current) analyserRef.current.disconnect();
        if (sourceRef.current) sourceRef.current.disconnect();
        if (streamRef.current) streamRef.current.getTracks().forEach((track: MediaStreamTrack) => track.stop());
        if (audioContextRef.current?.state !== 'closed') await audioContextRef.current?.close();
        if (outputAudioContextRef.current?.state !== 'closed') await outputAudioContextRef.current?.close();

        if (sessionRef.current) {
            try {
                sessionRef.current.close();
            } catch (err) {
                // Ignore double-close or already closed socket errors
            }
            sessionRef.current = null;
        }

        // Get the latest transcript from ref
        const finalTranscript: TranscriptEntry[] = [...transcriptRef.current];
        
        // Add any remaining user message if not finalized
        if (currentInputTranscriptionRef.current.trim() && !userMessageFinalizedRef.current) {
            finalTranscript.push({ speaker: 'user', text: currentInputTranscriptionRef.current.trim() });
        }
        
        // Add any remaining AI message
        if (currentOutputTranscriptionRef.current.trim()) {
            finalTranscript.push({ speaker: 'ai', text: currentOutputTranscriptionRef.current.trim() });
        }

        console.log('[ConvoCoach] Stopping session. Final transcript length:', finalTranscript.length);

        if (finalTranscript.length > 0) {
            try {
                const report = await generateSessionReport(finalTranscript);
                onSessionEnd(report);
            } catch (error) {
                console.error("Failed to generate report on session end", error);
                onSessionEnd(null);
            }
        } else {
            onSessionEnd(null); // No transcript, so no report
        }
    }, [onSessionEnd]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (turnStartTimeRef.current > 0) {
                const elapsedSeconds = (Date.now() - turnStartTimeRef.current) / 1000;
                const wordCount = (currentInputTranscriptionRef.current.match(/\S+/g) || []).length;
                if (elapsedSeconds > 1) {
                    const wpm = Math.round((wordCount / elapsedSeconds) * 60);
                    setRealtimeMetrics((prev: RealtimeMetrics) => ({ ...prev, pace: wpm }));
                }
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // Sync ref with state
    useEffect(() => {
        transcriptRef.current = transcript;
    }, [transcript]);

    useEffect(() => {
        return () => {
            if (sessionRef.current) {
                // Ensure we mark closed before cleanup to avoid late sends
                isSessionOpenRef.current = false;
                stopSession();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { 
        transcript, 
        inProgressTranscript, 
        aiInProgressTranscript, 
        realtimeMetrics, 
        analyser: analyserRef.current, 
        startSession, 
        stopSession,
        // Add debug function to manually add messages
        addTestMessage: (speaker: 'user' | 'ai', text: string) => {
            const now = new Date();
            const timestamp = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
            const newTranscript = [...transcriptRef.current, { speaker, text, timestamp }];
            transcriptRef.current = newTranscript;
            setTranscript([...newTranscript]);
            console.log('Test message added. Total:', newTranscript.length);
        }
    };
};