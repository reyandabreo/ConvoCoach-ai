import React, { useState, useRef, useEffect, createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppState, Scenario, SessionReportData, TranscriptEntry } from './types';
import { ConversationModeSelector } from './components/ConversationModeSelector';
import { useConvoCoach } from './hooks/useConvoCoach';
import { RealtimeDashboard } from './components/RealtimeDashboard';
import { SessionReport } from './components/SessionReport';
import { ArrowLeftIcon } from './components/icons';
import { ConversationOrb } from './components/ConversationOrb';
import { LandingPage } from './components/LandingPage';
import { AboutPage, PricingPage, BlogPage, ContactPage, LegalPage, DownloadPage, CareersPage, HelpPage, FaqPage } from './components/InfoPages';
import { ScenarioMetrics } from './components/ScenarioMetrics';

// --- Navigation Context ---
interface NavigationContextType {
  navigate: (state: AppState, options?: { section?: string }) => void;
}
export const NavigationContext = createContext<NavigationContextType>({
  navigate: () => console.error("Navigate function called outside of provider"),
});
// --- End Navigation Context ---


const ConversationView: React.FC<{
  scenario: Scenario;
  transcript: TranscriptEntry[];
  inProgressTranscript: string;
  aiInProgressTranscript: string;
  onStopSession: () => void;
  metrics: any;
  status: 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';
  analyser: AnalyserNode | null;
  addTestMessage?: (speaker: 'user' | 'ai', text: string) => void;
}> = ({ scenario, transcript, inProgressTranscript, aiInProgressTranscript, onStopSession, metrics, status, analyser, addTestMessage }) => {
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  console.log('\n🟨🟨🟨 [ConversationView] RENDERING 🟨🟨🟨');
  console.log('🟨 Transcript prop length:', transcript.length);
  console.log('🟨 Transcript prop contents:', transcript);
  console.log('🟨 inProgressTranscript:', inProgressTranscript);
  console.log('🟨 aiInProgressTranscript:', aiInProgressTranscript);
  console.log('🟨🟨🟨\n');

  // Handle scroll to check if user scrolled up
  const handleScroll = () => {
    const container = chatContainerRef.current;
    if (container) {
      const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;
      setShowScrollButton(!isNearBottom);
    }
  };

  const scrollToBottom = () => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // Only auto-scroll if user is near the bottom (within 100px)
    const chatContainer = transcriptEndRef.current?.parentElement;
    if (chatContainer) {
      const isNearBottom = chatContainer.scrollHeight - chatContainer.scrollTop - chatContainer.clientHeight < 100;
      if (isNearBottom) {
        transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [transcript, inProgressTranscript, aiInProgressTranscript]);

  const lastAiQuestion = [...transcript].reverse().find(e => e.speaker === 'ai')?.text || "Let's begin the conversation.";

  return (
    <div className="h-screen flex flex-col" style={{ background: '#1a1d29' }}>
      {/* Top Bar */}
      <div className="flex-shrink-0 px-4 py-3 flex justify-between items-center" style={{ background: '#24273a', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="w-1/3 flex justify-start">
          <button 
            onClick={onStopSession} 
            className="text-sm text-brand-secondary hover:text-brand-primary transition-colors flex items-center px-2 py-1 rounded-lg hover:bg-gray-700/50"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline font-medium">End & Get Report</span>
            <span className="sm:hidden font-medium">End</span>
          </button>
        </div>
        
        <div className="w-1/3 flex justify-center">
          <h2 className="font-bold text-base text-center truncate text-white">
            {scenario.title}
          </h2>
        </div>
        
        <div className="w-1/3 flex justify-end">
          {status === 'listening' && (
            <div className="inline-flex items-center px-2 py-1 text-xs font-bold text-red-400 bg-red-500/20 rounded-full border border-red-500/30">
              <span className="w-2 h-2 mr-2 bg-red-500 rounded-full opacity-75" />
              LIVE
            </div>
          )}
        </div>
      </div>

      {/* Context Card */}
      <div className="flex-shrink-0 px-4 py-2">
        <div className="rounded-lg px-3 py-2 border border-gray-700/30" style={{ background: '#24273a' }}>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <p className="text-sm text-gray-300 truncate">{lastAiQuestion}</p>
          </div>
        </div>
      </div>

      {/* Scenario-Specific Metrics */}
      {scenario.features && (
        <div className="flex-shrink-0 px-4 pb-2">
          <ScenarioMetrics scenario={scenario} transcript={transcript} metrics={metrics} />
        </div>
      )}

      {/* Chat Interface */}
      <div 
        ref={chatContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-2" 
        style={{ 
          minHeight: 0,
          maxHeight: '100%',
          background: '#1a1d29',
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          position: 'relative'
        }}
      >
        {/* Background ConversationOrb */}
        <div 
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.6,
            pointerEvents: 'none',
            zIndex: 0
          }}
        >
          <div style={{ transform: 'scale(2.5)' }}>
            <ConversationOrb status={status} onClick={() => {}} analyser={analyser} />
          </div>
        </div>

        {/* Messages Container */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Debug Panel - Hidden by default, toggle with console */}
          {false && (
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '3px 8px', fontSize: '10px', color: '#888', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <span>Messages: {transcript.length}</span>
              {inProgressTranscript && (
                <span style={{ color: '#60a5fa' }}>Speaking...</span>
              )}
              {aiInProgressTranscript && (
                <span style={{ color: '#a78bfa' }}>Leo responding...</span>
              )}
            </div>
          )}
        
          {/* Messages */}
          {transcript.map((entry, index) => {
            console.log('🎨 [RENDER] Message', index, '- Speaker:', entry.speaker, '- Text:', entry.text);
            return (
              <div 
                key={`msg-${index}-${entry.speaker}-${entry.text.substring(0, 10)}`}
                className={`flex flex-col ${entry.speaker === 'user' ? 'items-end' : 'items-start'} mb-4`}
              >
              <div
                className={`px-4 py-3 rounded-2xl max-w-[75%] backdrop-blur-md border ${
                  entry.speaker === 'user' 
                    ? 'bg-indigo-600/50 text-white border-indigo-400/40' 
                    : 'bg-gray-800/50 text-white border-gray-600/40'
                }`}
                style={{ 
                  wordBreak: 'break-word',
                  fontSize: '14px',
                  lineHeight: '1.5',
                  boxShadow: entry.speaker === 'user' 
                    ? '0 4px 20px rgba(99, 102, 241, 0.3)' 
                    : '0 4px 20px rgba(0, 0, 0, 0.4)'
                }}
              >
                {entry.text}
              </div>
              {entry.timestamp && (
                <div className="text-xs text-gray-400 mt-1 px-1 backdrop-blur-sm bg-gray-900/30 rounded px-2 py-0.5 inline-block">
                  {entry.timestamp}
                </div>
              )}
            </div>
          );
          })}
          {inProgressTranscript && (
            <div className="flex flex-col items-end mb-4">
              <div className="max-w-[75%] px-4 py-3 rounded-2xl backdrop-blur-md bg-indigo-600/50 text-white border border-indigo-400/40" style={{ boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)' }}>
                <p className="text-sm">{inProgressTranscript}</p>
              </div>
              <div className="text-xs text-gray-400 mt-1 px-2 py-0.5 backdrop-blur-sm bg-gray-900/30 rounded inline-block italic">typing...</div>
            </div>
          )}
          {aiInProgressTranscript && (
            <div className="flex flex-col items-start mb-4">
              <div className="max-w-[75%] px-4 py-3 rounded-2xl backdrop-blur-md bg-gray-800/50 text-white border border-gray-600/40" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)' }}>
                <p className="text-sm">{aiInProgressTranscript}</p>
              </div>
              <div className="text-xs text-gray-400 mt-1 px-2 py-0.5 backdrop-blur-sm bg-gray-900/30 rounded inline-block italic">speaking...</div>
            </div>
          )}
          {status === 'speaking' && !aiInProgressTranscript && (
            <div className="flex flex-col items-start mb-4">
              <div className="px-4 py-2 rounded-2xl backdrop-blur-md bg-gray-800/40 border border-gray-600/40 text-gray-200 text-sm flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms', animationDuration: '1s' }}></div>
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms', animationDuration: '1s' }}></div>
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms', animationDuration: '1s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={transcriptEndRef} />
        </div>
        
        {/* Scroll to Bottom Button */}
        {showScrollButton && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToBottom}
            className="fixed bottom-24 right-8 backdrop-blur-md bg-gray-800/80 hover:bg-gray-700/80 text-gray-300 hover:text-white rounded-full p-3 shadow-xl z-50 border border-gray-600/50 transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.button>
        )}
      </div>
      
      {/* Bottom Controls */}
      <div className="flex-shrink-0 py-3 px-4 flex items-center justify-between" style={{ background: '#24273a', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="text-xs text-gray-400 flex items-center gap-3">
          <span>{metrics.pace} WPM</span>
          <span>•</span>
          <span>{metrics.fillerWords} Filler</span>
        </div>
        <button
          onClick={onStopSession}
          className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 text-sm font-medium transition-all border border-red-500/30 hover:border-red-500/50"
        >
          End Session
        </button>
      </div>
    </div>
  );
};


const GeneratingReportView: React.FC = () => {
    const steps = ["Analyzing Clarity...", "Assessing Grammar...", "Evaluating Flow...", "Compiling Feedback..."];
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep(prev => (prev + 1) % steps.length);
        }, 1500);
        return () => clearInterval(interval);
    }, [steps.length]);
    
    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-center p-4">
            <div className="w-24 h-24 border-4 border-brand-secondary rounded-full border-t-transparent animate-spin mb-8"></div>
            <h2 className="text-3xl font-bold text-white mb-4">Generating Your Report</h2>
            <p className="text-gray-400 text-lg transition-opacity duration-500">{steps[currentStep]}</p>
        </div>
    );
};


const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING_PAGE);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);

  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [sessionReport, setSessionReport] = useState<SessionReportData | null>(null);
  const [conversationStatus, setConversationStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking' | 'error'>('idle');

  const handleSessionEnd = React.useCallback((report: SessionReportData | null) => {
    console.log('[App] handleSessionEnd called with report:', report ? 'YES' : 'NO');
    if (report) {
        setSessionReport(report);
        setAppState(AppState.SHOWING_REPORT);
    }else{
        // No report generated (e.g., user exited without speaking)
        alert("No conversation was captured. You'll be taken back to mode selection.");
        setSessionReport(null);
        setSelectedScenario(null);
        setAppState(AppState.SELECTING_MODE);
    }
  }, []);

  console.log('⚡ [App.tsx] RENDERING - App component');

  const { transcript, inProgressTranscript, aiInProgressTranscript, realtimeMetrics, analyser, startSession, stopSession, addTestMessage } = useConvoCoach(handleSessionEnd, setConversationStatus);

  console.log('⚡ [App.tsx] After useConvoCoach - transcript.length:', transcript.length);
  console.log('⚡ [App.tsx] After useConvoCoach - transcript:', transcript);

  useEffect(() => {
    console.log('\n💙💙💙 [App] TRANSCRIPT CHANGED! 💙💙💙');
    console.log('💙 Length:', transcript.length);
    console.log('💙 Contents:', transcript);
    if (transcript.length > 0) {
      transcript.forEach((msg, i) => {
        console.log(`💙 Message ${i + 1} - [${msg.speaker}]: "${msg.text}"`);
      });
    }
    console.log('💙💙💙\n');
  }, [transcript]);

  const navigate = (newState: AppState, options?: { section?: string }) => {
    setAppState(newState);
    if (options?.section) {
        setScrollTarget(options.section);
    } else {
        window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    if (appState === AppState.LANDING_PAGE && scrollTarget) {
      const element = document.getElementById(scrollTarget);
      if (element) {
        setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
            setScrollTarget(null); 
        }, 100);
      }
    }
  }, [appState, scrollTarget]);

  const handleSelectScenario = async (scenario: Scenario) => {
    try {
      const tempContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (tempContext.state === 'suspended') {
        await tempContext.resume();
      }
      await tempContext.close();

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Build comprehensive system instruction with questions if available
      let systemInstruction = scenario.prompt;
      if (scenario.questions && scenario.questions.length > 0) {
        systemInstruction += '\n\nHere are the questions to ask (one at a time, in order):\n';
        scenario.questions.forEach((q, i) => {
          systemInstruction += `${i + 1}. ${q}\n`;
        });
        systemInstruction += '\nAsk these questions one at a time. After they answer each question, optionally ask a brief follow-up if appropriate, then move to the next question. Track which question you\'re on and proceed through the list naturally.';
      }
      
      setSelectedScenario(scenario);
      setAppState(AppState.IN_CONVERSATION);
      startSession(systemInstruction, stream);
    } catch (err) {
      console.error("Failed to get microphone permission:", err);
      if ((err as Error).name === 'NotAllowedError') {
        alert("Microphone permission was denied. Please enable it in your browser settings to continue.");
      } else {
        alert("Could not access the microphone. Please check your browser permissions and ensure a microphone is connected.");
      }
      setConversationStatus('error');
    }
  };
  
  const handleStopSession = async () => {
    setAppState(AppState.GENERATING_REPORT);
    await stopSession();
  };
  
  const handleRestart = () => {
    setSessionReport(null);
    setSelectedScenario(null);
    navigate(AppState.SELECTING_MODE);
  };
  
  const handleBackToModes = () => {
    setSessionReport(null);
    setSelectedScenario(null);
    navigate(AppState.SELECTING_MODE);
  }

  const renderContent = () => {
      switch (appState) {
          case AppState.LANDING_PAGE: return <LandingPage />;
          case AppState.SELECTING_MODE: return <ConversationModeSelector onSelectScenario={handleSelectScenario} />;
          case AppState.IN_CONVERSATION: return selectedScenario ? <ConversationView scenario={selectedScenario} transcript={transcript} inProgressTranscript={inProgressTranscript} aiInProgressTranscript={aiInProgressTranscript} onStopSession={handleStopSession} metrics={realtimeMetrics} status={conversationStatus} analyser={analyser} addTestMessage={addTestMessage} /> : <GeneratingReportView />;
          case AppState.GENERATING_REPORT: return <GeneratingReportView />;
          case AppState.SHOWING_REPORT: return sessionReport ? <SessionReport report={sessionReport} onRestart={handleRestart} onBack={handleBackToModes} /> : <GeneratingReportView />;
          case AppState.ABOUT: return <AboutPage />;
          case AppState.PRICING: return <PricingPage />;
          case AppState.BLOG: return <BlogPage />;
          case AppState.CONTACT: return <ContactPage />;
          case AppState.LEGAL: return <LegalPage />;
          case AppState.DOWNLOAD: return <DownloadPage />;
          case AppState.CAREERS: return <CareersPage />;
          case AppState.HELP: return <HelpPage />;
          case AppState.FAQ: return <FaqPage />;
          default: return <LandingPage />;
      }
  };

  return (
    <NavigationContext.Provider value={{ navigate }}>
      <div className="min-h-screen bg-gray-900">
        {renderContent()}
      </div>
    </NavigationContext.Provider>
  );
};

export default App;