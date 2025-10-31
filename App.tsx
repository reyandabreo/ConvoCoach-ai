import React, { useState, useRef, useEffect, createContext, useContext } from 'react';
import { AppState, Scenario, SessionReportData, TranscriptEntry } from './types';
import { ConversationModeSelector } from './components/ConversationModeSelector';
import { useConvoCoach } from './hooks/useConvoCoach';
import { RealtimeDashboard } from './components/RealtimeDashboard';
import { SessionReport } from './components/SessionReport';
import { ArrowLeftIcon } from './components/icons';
import { ConversationOrb } from './components/ConversationOrb';
import { LandingPage } from './components/LandingPage';
import { AboutPage, PricingPage, BlogPage, ContactPage, LegalPage, DownloadPage, CareersPage, HelpPage, FaqPage } from './components/InfoPages';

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
  onStopSession: () => void;
  metrics: any;
  status: 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';
  analyser: AnalyserNode | null;
}> = ({ scenario, transcript, inProgressTranscript, onStopSession, metrics, status, analyser }) => {
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript, inProgressTranscript, status]);

  const lastAiQuestion = [...transcript].reverse().find(e => e.speaker === 'ai')?.text || "Let's begin the conversation.";

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Top Bar */}
      <div className="flex-shrink-0 bg-gray-800/80 backdrop-blur-md border-b border-gray-700 p-3 flex justify-between items-center">
        <div className="w-1/3 flex justify-start">
            <button onClick={onStopSession} className="text-sm text-brand-secondary hover:text-brand-primary transition-colors flex items-center group">
                <ArrowLeftIcon className="w-4 h-4 mr-1 sm:mr-2 transform group-hover:-translate-x-1 transition-transform" />
                <span className="hidden sm:inline">End & Get Report</span>
                <span className="sm:hidden">End</span>
            </button>
        </div>
        <div className="w-1/3 flex justify-center">
            <h2 className="font-semibold text-base sm:text-lg text-center truncate">{scenario.title}</h2>
        </div>
        <div className="w-1/3 flex justify-end">
            {status === 'listening' && (
                 <div className="inline-flex items-center px-2 py-1 text-xs font-medium text-red-500 bg-red-500/10 rounded-full">
                    <span className="w-2 h-2 mr-1.5 bg-red-500 rounded-full animate-pulse"></span>
                    LIVE
                </div>
            )}
        </div>
      </div>

      {/* Context Card */}
      <div className="flex-shrink-0 p-4">
        <div className="bg-gray-800 rounded-lg p-3 border border-gray-700 shadow-sm">
            <p className="text-sm text-gray-400 italic">Leo's Prompt:</p>
            <p className="text-base text-gray-100">{lastAiQuestion}</p>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex-grow overflow-y-auto mb-2 px-4 space-y-4">
        {transcript.map((entry, index) => (
          <div key={index} className={`flex items-end gap-2 ${entry.speaker === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xl p-3 rounded-lg shadow-md ${
                entry.speaker === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-100'
              }`}
            >
              <p>{entry.text}</p>
            </div>
          </div>
        ))}
        {inProgressTranscript && (
             <div className="flex justify-end">
                <div className="max-w-xl p-3 rounded-lg bg-indigo-600/75 text-gray-200 italic">
                    <p>{inProgressTranscript}</p>
                </div>
            </div>
        )}
        {status === 'speaking' && (
             <div className="flex justify-start">
                <div className="max-w-xl p-3 rounded-lg bg-gray-700 text-gray-100 flex items-center space-x-2">
                    <p className="text-sm italic text-gray-400">Lily is thinking...</p>
                    <div className="w-2 h-2 bg-brand-secondary rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                    <div className="w-2 h-2 bg-brand-secondary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-brand-secondary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
            </div>
        )}
         <div ref={transcriptEndRef} />
      </div>
      
      {/* Bottom Controls */}
      <div className="flex-shrink-0 bg-gray-900/80 backdrop-blur-md pt-2 pb-4 px-4 flex flex-col items-center">
         <RealtimeDashboard metrics={metrics} />
         <div className="relative flex flex-col items-center">
            <ConversationOrb status={status} onClick={onStopSession} analyser={analyser} />
         </div>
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

  const handleSessionEnd = (report: SessionReportData | null) => {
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
  };

  const { transcript, inProgressTranscript, realtimeMetrics, analyser, startSession, stopSession } = useConvoCoach(handleSessionEnd, setConversationStatus);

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
      
      setSelectedScenario(scenario);
      setAppState(AppState.IN_CONVERSATION);
      startSession(scenario.prompt, stream);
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
          case AppState.IN_CONVERSATION: return selectedScenario ? <ConversationView scenario={selectedScenario} transcript={transcript} inProgressTranscript={inProgressTranscript} onStopSession={handleStopSession} metrics={realtimeMetrics} status={conversationStatus} analyser={analyser} /> : <GeneratingReportView />;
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