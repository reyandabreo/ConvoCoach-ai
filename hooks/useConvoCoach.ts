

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
    const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
    const [inProgressTranscript, setInProgressTranscript] = useState('');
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

    const currentInputTranscriptionRef = useRef('');
    const currentOutputTranscriptionRef = useRef('');
    const turnStartTimeRef = useRef(0);

    let nextStartTime = 0;

    const startSession = useCallback(async (systemInstruction: string, stream: MediaStream) => {
        // Increment session sequence to invalidate any in-flight older sessions
        const seq = ++sessionSeqRef.current;
        setTranscript([]);
        setInProgressTranscript('');
        setRealtimeMetrics({ pace: 0, fillerWords: 0, volume: 0 });
        currentInputTranscriptionRef.current = '';
        currentOutputTranscriptionRef.current = '';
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
                        processorRef.current = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
                        analyserRef.current = audioContextRef.current!.createAnalyser();
                        analyserRef.current.fftSize = 256;

                        processorRef.current.onaudioprocess = (audioProcessingEvent) => {
                            if (seq !== sessionSeqRef.current) return; // ignore late frames for stale session
                            const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                            setRealtimeMetrics(prev => ({ ...prev, volume: calculateVolume(inputData) }));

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
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        if (seq !== sessionSeqRef.current) return; // ignore messages from stale sessions
                        // Handle streaming of user's in-progress speech
                        if (message.serverContent?.inputTranscription) {
                            const text = message.serverContent.inputTranscription.text || '';
                            currentInputTranscriptionRef.current += text;
                            setInProgressTranscript(currentInputTranscriptionRef.current);
                
                            if (turnStartTimeRef.current === 0 && text.trim()) {
                                turnStartTimeRef.current = Date.now();
                            }
                
                            setRealtimeMetrics(prev => ({
                                ...prev,
                                fillerWords: (currentInputTranscriptionRef.current.match(FILLER_WORDS_REGEX) || []).length,
                            }));
                        }
                
                        // Handle streaming of AI's in-progress speech
                        if (message.serverContent?.outputTranscription) {
                            const text = message.serverContent.outputTranscription.text || '';
                            currentOutputTranscriptionRef.current += text;
                
                            setTranscript(prev => {
                                const last = prev[prev.length - 1];
                                if (last && last.speaker === 'ai') {
                                    const newTranscript = [...prev];
                                    newTranscript[newTranscript.length - 1] = { ...last, text: currentOutputTranscriptionRef.current };
                                    return newTranscript;
                                }
                                return [...prev, { speaker: 'ai', text: currentOutputTranscriptionRef.current }];
                            });
                        }
                        
                        // When turn is complete, finalize the transcript entries for the turn
                        if (message.serverContent?.turnComplete) {
                            const finalUserText = currentInputTranscriptionRef.current.trim();
                            const finalAiText = currentOutputTranscriptionRef.current.trim();
                            
                            setTranscript(prev => {
                                const newTranscript = [...prev];
                                const lastIdx = newTranscript.length - 1;
                                const last = newTranscript[lastIdx];
                                let aiIndex = -1;

                                // If we were streaming AI as the last entry, finalize its text in place
                                if (last && last.speaker === 'ai') {
                                    aiIndex = lastIdx;
                                    if (finalAiText) {
                                        newTranscript[lastIdx] = { speaker: 'ai', text: finalAiText };
                                    } else {
                                        // If no final AI text, keep whatever was streamed
                                    }
                                } else if (finalAiText) {
                                    // No streamed AI entry; append final AI now and remember its index
                                    newTranscript.push({ speaker: 'ai', text: finalAiText });
                                    aiIndex = newTranscript.length - 1;
                                }

                                // Insert user's final text immediately before AI entry when possible
                                if (finalUserText) {
                                    if (aiIndex >= 0) {
                                        newTranscript.splice(aiIndex, 0, { speaker: 'user', text: finalUserText });
                                    } else {
                                        newTranscript.push({ speaker: 'user', text: finalUserText });
                                    }
                                }
                                return newTranscript;
                            });
                            
                            // Reset for the next turn
                            setInProgressTranscript('');
                            currentInputTranscriptionRef.current = '';
                            currentOutputTranscriptionRef.current = '';
                            turnStartTimeRef.current = 0;
                            setRealtimeMetrics(prev => ({ ...prev, pace: 0 }));
                        }
                
                        // Handle AI audio playback
                        const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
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
        if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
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

        let finalTranscript = transcript;
        if (currentInputTranscriptionRef.current.trim()) {
            finalTranscript = [...transcript, { speaker: 'user', text: currentInputTranscriptionRef.current.trim() }];
        }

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
    }, [transcript, onSessionEnd]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (turnStartTimeRef.current > 0) {
                const elapsedSeconds = (Date.now() - turnStartTimeRef.current) / 1000;
                const wordCount = (currentInputTranscriptionRef.current.match(/\S+/g) || []).length;
                if (elapsedSeconds > 1) {
                    const wpm = Math.round((wordCount / elapsedSeconds) * 60);
                    setRealtimeMetrics(prev => ({ ...prev, pace: wpm }));
                }
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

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

    return { transcript, inProgressTranscript, realtimeMetrics, analyser: analyserRef.current, startSession, stopSession };
};