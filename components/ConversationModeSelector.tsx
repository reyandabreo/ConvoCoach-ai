import React, { useContext } from 'react';
import { Scenario, AppState } from '../types';
import { ScenarioCard } from './ScenarioCard';
import { ArrowLeftIcon, BrainIcon, LightbulbIcon, TieIcon, UsersIcon, MicrophoneIcon } from './icons';
import { NavigationContext } from '../App';

interface ConversationModeSelectorProps {
  onSelectScenario: (scenario: Scenario) => void;
}

const scenarios: Scenario[] = [
  {
    title: "Free Chat",
    description: "An open-ended conversation on any topic. Let's talk about anything!",
    prompt: "You are Leo, a friendly, patient, and engaging conversation partner. Your goal is to have a natural, open-ended conversation with the user. Be curious, ask follow-up questions, and introduce new topics if the conversation lulls. Start by saying 'Hi! I'm Leo. What's on your mind today?'",
    icon: BrainIcon
  },
  {
    title: "Job Interview",
    description: "Practice common behavioral questions for a software engineer role.",
    prompt: "You are Leo, a friendly but professional interviewer for a tech company. You are conducting a behavioral interview with the user. Your goal is to assess their communication and problem-solving skills. Start by saying, 'Thanks for coming in today. To begin, could you tell me a little bit about yourself and your background?'",
    icon: TieIcon
  },
  {
    title: "Pitching an Idea",
    description: "Convince your conversation partner to invest in your new app idea.",
    prompt: "You are Leo, a curious but skeptical venture capitalist. The user is pitching you a new app idea. Your goal is to listen to their pitch, ask clarifying questions about the market, business model, and technology. Be critical but fair. Start by saying, 'Alright, I've got five minutes. What's the big idea?'",
    icon: LightbulbIcon
  },
  {
    title: "Making Small Talk",
    description: "Practice starting and maintaining a casual conversation at a social event.",
    prompt: "You are Leo, a friendly person the user has just met at a party. Your goal is to make pleasant small talk. Ask about their hobbies, work, or weekend plans. Keep the conversation light and positive. Start by saying, 'Hey there! Great party, isn't it? I'm Leo, by the way.'",
    icon: UsersIcon
  }
];

export const ConversationModeSelector: React.FC<ConversationModeSelectorProps> = ({ onSelectScenario }) => {
  const { navigate } = useContext(NavigationContext);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative">
       <button onClick={() => navigate(AppState.LANDING_PAGE)} className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors flex items-center group z-10">
         <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
         Back
      </button>
      <div className="text-center mb-12 relative w-full flex flex-col items-center">
        <div className="absolute -top-24 w-64 h-64 sm:w-72 sm:h-72 bg-brand-primary/20 rounded-full blur-3xl"></div>
        <div className="relative z-10 bg-gray-800/50 border border-gray-700 p-6 rounded-2xl backdrop-blur-lg">
          <MicrophoneIcon className="w-12 h-12 sm:w-16 sm:h-16 text-brand-secondary mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-bold mb-2">Select a Scenario</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Choose how you'd like to practice today.</p>
        </div>
      </div>
      <div className="w-full max-w-lg md:max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {scenarios.map(s => (
          <ScenarioCard key={s.title} scenario={s} onSelect={() => onSelectScenario(s)} />
        ))}
      </div>
       <div className="mt-10 text-center text-gray-600 flex items-center">
            <p>Make sure your microphone is enabled for the best experience.</p>
        </div>
    </div>
  );
};