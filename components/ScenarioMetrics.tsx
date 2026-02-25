import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Scenario } from '../types';

interface ScenarioMetricsProps {
  scenario: Scenario;
  transcript: any[];
  metrics: any;
}

export const ScenarioMetrics: React.FC<ScenarioMetricsProps> = ({ scenario, transcript, metrics }) => {
  const [timer, setTimer] = useState(0);
  const [confidenceLevel, setConfidenceLevel] = useState(50);
  const [investmentMeter, setInvestmentMeter] = useState(30);
  const [rapportScore, setRapportScore] = useState(40);
  const [stressLevel, setStressLevel] = useState(30);
  const [keyPoints, setKeyPoints] = useState({
    problem: false,
    solution: false,
    market: false,
    revenue: false
  });

  // Timer for scenarios with time tracking
  useEffect(() => {
    if (scenario.features?.showTimer) {
      const interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [scenario.features?.showTimer]);

  // Calculate dynamic metrics based on conversation
  useEffect(() => {
    const messageCount = transcript.length;
    const userMessages = transcript.filter(t => t.speaker === 'user');
    
    // Simulate confidence based on speech pace and message length
    if (userMessages.length > 0) {
      const avgLength = userMessages.reduce((acc, m) => acc + m.text.length, 0) / userMessages.length;
      const newConfidence = Math.min(Math.max(30, avgLength / 3 + metrics.pace / 2), 100);
      setConfidenceLevel(Math.round(newConfidence));
    }

    // Investment meter increases with engagement
    if (scenario.type === 'pitch') {
      const engagement = Math.min(100, 30 + messageCount * 8);
      setInvestmentMeter(engagement);
      
      // Track key points mentioned
      const allText = userMessages.map(m => m.text.toLowerCase()).join(' ');
      setKeyPoints({
        problem: allText.includes('problem') || allText.includes('issue') || allText.includes('pain'),
        solution: allText.includes('solution') || allText.includes('solve') || allText.includes('app'),
        market: allText.includes('market') || allText.includes('customer') || allText.includes('user'),
        revenue: allText.includes('revenue') || allText.includes('money') || allText.includes('monetize') || allText.includes('pricing')
      });
    }

    // Rapport score for small talk
    if (scenario.type === 'small-talk') {
      const rapport = Math.min(100, 40 + messageCount * 10);
      setRapportScore(rapport);
    }

    // Stress level (inverse of confidence)
    setStressLevel(Math.max(10, 100 - confidenceLevel));
  }, [transcript, metrics, scenario.type]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getConfidenceColor = (level: number) => {
    if (level < 40) return 'text-red-400';
    if (level < 70) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getInvestmentColor = (level: number) => {
    if (level < 40) return 'from-red-500 to-red-600';
    if (level < 70) return 'from-yellow-500 to-orange-500';
    return 'from-green-500 to-emerald-500';
  };

  if (!scenario.features) return null;

  return (
    <div className="flex flex-wrap items-center gap-4 text-xs">
      {/* Timer - for Job Interview and Pitch */}
      {scenario.features.showTimer && (
        <motion.div 
          className="flex items-center gap-2 backdrop-blur-md bg-gray-800/40 px-3 py-1.5 rounded-lg border border-gray-600/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-gray-300 font-medium">{formatTime(timer)}</span>
        </motion.div>
      )}

      {/* Confidence Meter - for Job Interview */}
      {scenario.features.showConfidenceMeter && (
        <motion.div 
          className="flex items-center gap-2 backdrop-blur-md bg-gray-800/40 px-3 py-1.5 rounded-lg border border-gray-600/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-gray-400">Confidence:</span>
          <span className={`font-bold ${getConfidenceColor(confidenceLevel)}`}>{confidenceLevel}%</span>
        </motion.div>
      )}

      {/* Stress Meter - for Job Interview */}
      {scenario.features.showStressMeter && (
        <motion.div 
          className="flex items-center gap-2 backdrop-blur-md bg-gray-800/40 px-3 py-1.5 rounded-lg border border-gray-600/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex gap-0.5">
            {[...Array(3)].map((_, i) => (
              <div 
                key={i}
                className={`w-1 h-3 rounded-full ${
                  i < Math.floor(stressLevel / 33) ? 'bg-red-500' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-gray-400">Stress</span>
        </motion.div>
      )}

      {/* Investment Meter - for Pitch */}
      {scenario.features.showInvestmentMeter && (
        <motion.div 
          className="flex items-center gap-2 backdrop-blur-md bg-gray-800/40 px-3 py-1.5 rounded-lg border border-gray-600/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="w-20 h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full bg-gradient-to-r ${getInvestmentColor(investmentMeter)}`}
              initial={{ width: 0 }}
              animate={{ width: `${investmentMeter}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-gray-300 font-medium">{investmentMeter}%</span>
        </motion.div>
      )}

      {/* Key Points Tracker - for Pitch */}
      {scenario.features.showKeyPointsTracker && (
        <motion.div 
          className="flex items-center gap-1.5 backdrop-blur-md bg-gray-800/40 px-3 py-1.5 rounded-lg border border-gray-600/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-gray-400 text-[10px]">Covered:</span>
          {Object.entries(keyPoints).map(([key, covered]) => (
            <div 
              key={key}
              className={`w-1.5 h-1.5 rounded-full ${covered ? 'bg-green-400' : 'bg-gray-600'}`}
              title={key}
            />
          ))}
        </motion.div>
      )}

      {/* Rapport Score - for Small Talk */}
      {scenario.features.showRapportScore && (
        <motion.div 
          className="flex items-center gap-2 backdrop-blur-md bg-gray-800/40 px-3 py-1.5 rounded-lg border border-gray-600/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <svg className="w-4 h-4 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
          </svg>
          <span className="text-gray-400">Rapport:</span>
          <span className="text-pink-400 font-bold">{rapportScore}%</span>
        </motion.div>
      )}
    </div>
  );
};
