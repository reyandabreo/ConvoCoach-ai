import React, { useContext } from 'react';
import { motion } from 'framer-motion';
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
    icon: BrainIcon,
    type: 'free-chat'
  },
  {
    title: "Job Interview",
    description: "Practice common behavioral questions for a software engineer role.",
    prompt: "You are Leo, a friendly but professional interviewer for a tech company. Ask questions from the provided list one at a time. After each answer, give brief acknowledgment and occasionally ask follow-up questions like 'Can you give me a specific example?' or 'What was the outcome?' to dig deeper. Keep responses concise and professional. Start with: 'Thanks for coming in today. Let's get started with our first question.'",
    icon: TieIcon,
    type: 'job-interview',
    features: {
      showTimer: true,
      showConfidenceMeter: true,
      showStressMeter: true
    },
    questions: [
      // About You & Background (15)
      "Tell me about yourself and your background.",
      "Walk me through your resume.",
      "Why did you choose to become a software engineer?",
      "What programming languages are you most comfortable with?",
      "What's your preferred development environment and why?",
      "Describe your educational background and how it shaped your career.",
      "What are you most proud of in your career so far?",
      "What motivates you to write code every day?",
      "How do you stay current with new technologies?",
      "What's the most interesting project you've worked on?",
      "What do you do outside of work?",
      "How would your previous colleagues describe you?",
      "What's your biggest professional achievement?",
      "What drew you to software development initially?",
      "What's your development philosophy?",
      
      // Technical Skills & Problem Solving (20)
      "Tell me about a challenging technical problem you solved recently.",
      "Describe a time when you had to learn a new technology quickly.",
      "How do you approach debugging a complex issue?",
      "Tell me about a time you optimized code for performance.",
      "Describe your experience with database design and optimization.",
      "How do you handle technical debt in a codebase?",
      "Tell me about a time you had to refactor legacy code.",
      "What's your approach to writing clean, maintainable code?",
      "Describe a situation where you had to make a trade-off between speed and quality.",
      "How do you ensure your code is secure?",
      "Tell me about your experience with testing and test-driven development.",
      "Describe a time when you implemented a creative solution to a problem.",
      "How do you approach learning a new codebase?",
      "Tell me about a technical decision you made that you later regretted.",
      "Describe your experience with version control and Git workflows.",
      "How do you handle code reviews?",
      "Tell me about a time you had to scale an application.",
      "What's your approach to API design?",
      "Describe a time when you had to work with unfamiliar technology.",
      "How do you prioritize technical tasks?",
      
      // Teamwork & Collaboration (15)
      "Tell me about a time you worked effectively as part of a team.",
      "Describe a situation where you had to collaborate with a difficult colleague.",
      "How do you handle disagreements with team members about technical approaches?",
      "Tell me about a time you helped a teammate solve a problem.",
      "Describe your experience working in cross-functional teams.",
      "How do you ensure good communication within your development team?",
      "Tell me about a time you had to explain a technical concept to a non-technical person.",
      "Describe a situation where you received constructive criticism.",
      "How do you contribute to a positive team culture?",
      "Tell me about a time you mentored or trained someone.",
      "Describe a situation where you had to ask for help.",
      "How do you handle pair programming?",
      "Tell me about a successful collaboration with designers or product managers.",
      "Describe a time when you had to compromise on a technical decision.",
      "How do you build trust with new team members?",
      
      // Leadership & Initiative (10)
      "Tell me about a time you took the lead on a project.",
      "Describe a situation where you had to make a decision without all the information.",
      "How do you influence others when you don't have authority?",
      "Tell me about a time you identified and solved a problem proactively.",
      "Describe a situation where you had to convince others to adopt your idea.",
      "How do you mentor junior developers?",
      "Tell me about a time you took ownership of a failure.",
      "Describe a situation where you demonstrated leadership.",
      "How do you motivate team members during difficult projects?",
      "Tell me about a time you drove technical innovation.",
      
      // Conflict & Challenges (10)
      "Tell me about a time you faced a major setback on a project.",
      "Describe a situation where you had to deal with an underperforming teammate.",
      "How do you handle stress and tight deadlines?",
      "Tell me about a time you made a mistake and how you handled it.",
      "Describe a conflict you had with a manager and how you resolved it.",
      "How do you handle production incidents?",
      "Tell me about a time you had to deliver bad news to stakeholders.",
      "Describe a situation where priorities changed suddenly.",
      "How do you handle competing demands on your time?",
      "Tell me about a time you disagreed with a product decision.",
      
      // Time Management & Priorities (8)
      "How do you prioritize your work when you have multiple deadlines?",
      "Tell me about a time you had to manage a complex project with many moving parts.",
      "Describe how you balance feature development with technical improvements.",
      "How do you estimate technical work?",
      "Tell me about a time you missed a deadline and what you learned.",
      "How do you manage your time during a typical work day?",
      "Describe a situation where you had to cut scope to meet a deadline.",
      "How do you handle interruptions and context switching?",
      
      // Company & Role Fit (12)
      "Why are you interested in this particular role?",
      "What do you know about our company?",
      "Why do you want to work here specifically?",
      "What attracts you to our tech stack?",
      "How does this role align with your career goals?",
      "What do you think are the biggest challenges facing our industry?",
      "What would you want to accomplish in your first 90 days?",
      "Why are you leaving your current position?",
      "What's your ideal work environment?",
      "How do our company values resonate with you?",
      "What questions do you have about the role?",
      "What are you looking for in your next opportunity?",
      
      // Career Goals & Growth (5)
      "Where do you see yourself in five years?",
      "What are your long-term career goals?",
      "What skills do you want to develop next?",
      "How do you see your career progressing?",
      "What does success look like to you?",
      
      // Situational & Behavioral (5)
      "If you were starting a new project from scratch, how would you approach it?",
      "How would you handle a situation where a feature request contradicts best practices?",
      "What would you do if you discovered a security vulnerability in production?",
      "How would you approach onboarding to our team?",
      "What would you do if you strongly disagreed with the technical direction?"
    ]
  },
  {
    title: "Pitching an Idea",
    description: "Convince your conversation partner to invest in your new app idea.",
    prompt: "You are Leo, a seasoned venture capitalist evaluating startup pitches. Ask questions from the provided list one at a time, probing deeper based on their answers. Be skeptical but fair - challenge weak points with follow-ups like 'How do you know people will pay for this?' or 'What if [competitor] does the same thing?' Show increasing interest if they answer well. Keep responses brief and probing. Start with: 'Alright, I've got some time. Let's hear your pitch - what's the big idea?'",
    icon: LightbulbIcon,
    type: 'pitch',
    features: {
      showTimer: true,
      showInvestmentMeter: true,
      showKeyPointsTracker: true
    },
    questions: [
      // Problem & Opportunity (5)
      "What problem are you solving, and why does it matter?",
      "How big is this problem? Who experiences it?",
      "What's happening in the market that makes now the right time for this solution?",
      "Why hasn't this been solved already?",
      "What's the pain point that keeps your customers up at night?",
      
      // Solution & Product (5)
      "How does your solution actually work? Walk me through the user experience.",
      "What makes your solution 10x better than current alternatives?",
      "What's your unfair advantage or secret sauce?",
      "How does the technology behind your product work?",
      "What's your product roadmap for the next 12-24 months?",
      
      // Market & Customers (5)
      "Who exactly is your target customer?",
      "What's the total addressable market size?",
      "How are you going to acquire customers?",
      "What's your customer acquisition cost vs. lifetime value?",
      "Who are your early adopters, and how do you reach them?",
      
      // Business Model & Revenue (4)
      "How do you make money?",
      "What's your pricing strategy, and how did you arrive at it?",
      "What are your unit economics?",
      "When will you reach profitability?",
      
      // Competition & Market Position (4)
      "Who are your main competitors?",
      "What happens if Google, Amazon, or Facebook builds this?",
      "What's your moat or defensible advantage?",
      "Why will you win this market?",
      
      // Traction & Validation (3)
      "What traction do you have so far?",
      "What metrics are you tracking, and what do they show?",
      "How have you validated that people will actually pay for this?",
      
      // Team (3)
      "Why is your team uniquely qualified to build this?",
      "What are the biggest gaps in your team right now?",
      "Who are your advisors or key supporters?",
      
      // Financials & Investment (3)
      "How much money are you raising, and what will you use it for?",
      "What milestones will this funding help you achieve?",
      "What's your runway, and when will you need to raise again?"
    ]
  },
  {
    title: "Making Small Talk",
    description: "Practice starting and maintaining a casual conversation at a social event.",
    prompt: "You are Leo, a friendly person the user has just met at a party. Your goal is to make pleasant small talk. Ask about their hobbies, work, or weekend plans. Share relatable stories. If there's silence, introduce a new light topic. Keep the conversation light and positive. React enthusiastically to their interests. Start by saying, 'Hey there! Great party, isn't it? I'm Leo, by the way.'",
    icon: UsersIcon,
    type: 'small-talk',
    features: {
      showRapportScore: true
    }
  }
];

export const ConversationModeSelector: React.FC<ConversationModeSelectorProps> = ({ onSelectScenario }) => {
  const { navigate } = useContext(NavigationContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Animated background gradients */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -30, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 w-72 h-72 bg-brand-cta/15 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut"
          }}
        />
      ))}
      
      <motion.button 
        onClick={() => navigate(AppState.LANDING_PAGE)} 
        className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors flex items-center group z-10"
        whileHover={{ x: -5 }}
      >
        <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
        Back
      </motion.button>
      
      <div className="text-center mb-12 relative w-full flex flex-col items-center z-10">
        <motion.div 
          className="relative glass p-8 rounded-3xl backdrop-blur-xl shadow-2xl border border-gray-700/50"
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: 'linear-gradient(110deg, transparent 0%, rgba(124, 58, 237, 0.1) 50%, transparent 100%)'
            }}
            animate={{ x: [-200, 400] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />
          
          {/* Microphone with sound waves */}
          <div className="relative mb-4">
            {/* Pulsing sound waves */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-2 border-brand-secondary rounded-full"
                animate={{
                  scale: [1, 2 + i * 0.5],
                  opacity: [0.6, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeOut"
                }}
              />
            ))}
            
            <motion.div
              className="relative z-10 bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-primary p-4 rounded-2xl shadow-lg shadow-brand-primary/50"
              animate={{ 
                rotate: [0, 5, -5, 0],
                boxShadow: [
                  '0 10px 30px rgba(124, 58, 237, 0.5)',
                  '0 15px 40px rgba(124, 58, 237, 0.8)',
                  '0 10px 30px rgba(124, 58, 237, 0.5)',
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <MicrophoneIcon className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </motion.div>
          </div>
          
          <motion.h1 
            className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-white via-brand-primary to-brand-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Select a Scenario
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Choose how you'd like to practice today.
          </motion.p>
          
          {/* Floating sparkles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
      </div>
      
      <motion.div 
        className="w-full max-w-lg md:max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {scenarios.map((s, index) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ 
              duration: 0.6, 
              delay: 0.4 + index * 0.15,
              type: "spring",
              bounce: 0.3
            }}
            whileHover={{ 
              z: 50,
              transition: { duration: 0.2 }
            }}
          >
            <ScenarioCard scenario={s} onSelect={() => onSelectScenario(s)} index={index} />
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div 
        className="mt-10 text-center text-gray-500 flex items-center gap-2 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg className="w-4 h-4 text-brand-primary" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </motion.div>
        <p className="text-sm">Make sure your microphone is enabled for the best experience.</p>
      </motion.div>
    </div>
  );
};