import type { FC } from 'react';
export enum AppState {
  // Interactive App States
  LANDING_PAGE,
  SELECTING_MODE,
  IN_CONVERSATION,
  GENERATING_REPORT,
  SHOWING_REPORT,
  // Static Page States
  ABOUT,
  PRICING,
  BLOG,
  CONTACT,
  LEGAL,
  DOWNLOAD,
  CAREERS,
  HELP,
  FAQ,
}

export enum ConversationMode {
  FREE_CHAT = "Free Chat",
  SCENARIO = "Scenario",
  TOPIC_DIVE = "Topic Deep-Dive",
}

export interface Scenario {
  title: string;
  description: string;
  prompt: string;
  icon?: FC<{className?: string}>;
  type?: 'free-chat' | 'job-interview' | 'pitch' | 'small-talk';
  features?: {
    showTimer?: boolean;
    showConfidenceMeter?: boolean;
    showInvestmentMeter?: boolean;
    showRapportScore?: boolean;
    showStressMeter?: boolean;
    showKeyPointsTracker?: boolean;
  };
  questions?: string[];
}

export interface RealtimeMetrics {
  pace: number;
  fillerWords: number;
  volume: number;
}

export interface ClarityAndDelivery {
  score: number;
  pace: {
    wpm: number;
    feedback: string;
  };
  fillerWords: {
    count: number;
    words: string[];
    feedback: string;
  };
  pronunciation: {
    words: string[];
    feedback: string;
  };
}

export interface FluencyAndLanguage {
  score: number;
  grammar: {
    errors: {
      incorrect: string;
      correct: string;
      explanation: string;
    }[];
    feedback: string;
  };
  vocabulary: {
    upgrades: {
      original: string;
      suggestion: string;
    }[];
    feedback: string;
  };
}

export interface ConversationalSkills {
  score: number;
  flowAndCoherence: {
    feedback: string;
  };
  turnTaking: {
    user: number;
    ai: number;
    feedback: string;
  };
  questionRatio: {
    user: number;
    ai: number;
    feedback: string;
  };
}

export interface SessionReportData {
  clarityAndDelivery: ClarityAndDelivery;
  fluencyAndLanguage: FluencyAndLanguage;
  conversationalSkills: ConversationalSkills;
  overallFeedback: string;
}

export interface TranscriptEntry {
  speaker: 'user' | 'ai';
  text: string;
  timestamp?: string;
}