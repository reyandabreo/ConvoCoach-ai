import React from 'react';
import { motion } from 'framer-motion';
import { RealtimeMetrics } from '../types';

interface RealtimeDashboardProps {
  metrics: RealtimeMetrics;
}

const getPaceFeedback = (wpm: number) => {
  if (wpm === 0) return { text: "...", color: "text-gray-400", strokeColor: "#9ca3af", bgColor: "bg-gray-400/20", percentage: 0 };
  if (wpm < 100) return { text: "Slow", color: "text-blue-400", strokeColor: "#60a5fa", bgColor: "bg-blue-400/20", percentage: (wpm / 150) * 100 };
  if (wpm > 170) return { text: "Fast", color: "text-red-400", strokeColor: "#f87171", bgColor: "bg-red-400/20", percentage: 100 };
  return { text: "Good", color: "text-green-400", strokeColor: "#4ade80", bgColor: "bg-green-400/20", percentage: (wpm / 150) * 100 };
};

const CircularProgress: React.FC<{ percentage: number; color: string; size?: number }> = ({ percentage, color, size = 80 }) => {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      {/* Background circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="rgba(75, 85, 99, 0.3)"
        strokeWidth={strokeWidth}
        fill="none"
      />
      {/* Progress circle */}
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          strokeDasharray: circumference,
          filter: `drop-shadow(0 0 6px ${color})`,
        }}
      />
    </svg>
  );
};

export const RealtimeDashboard: React.FC<RealtimeDashboardProps> = ({ metrics }) => {
  const pace = getPaceFeedback(metrics.pace);
  const fillerPercentage = Math.min((metrics.fillerWords / 10) * 100, 100);
  const fillerColor = metrics.fillerWords > 5 ? '#fb923c' : metrics.fillerWords > 0 ? '#fbbf24' : '#4ade80';

  return (
    <motion.div 
      className="w-full max-w-2xl mx-auto glass rounded-2xl p-6 mb-6 shadow-2xl border border-gray-700/50 backdrop-blur-xl relative overflow-hidden"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(circle at top left, rgba(168, 85, 247, 0.3), transparent 50%), radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.3), transparent 50%)'
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
      <div className="relative z-10">
        <motion.h3 
          className="text-center text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Real-time Analysis
        </motion.h3>
        
        <div className="grid grid-cols-2 gap-8">
          {/* Pace Metric */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-gray-800/60 to-gray-900/60 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300">
              {/* Hover glow effect */}
              <div className={`absolute inset-0 ${pace.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="relative z-10 flex flex-col items-center">
                {/* Icon */}
                <div className="mb-3 p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                
                <div className="text-xs text-gray-400 uppercase font-semibold tracking-wider mb-4">Pace</div>
                
                {/* Circular progress */}
                <div className="relative mb-4">
                  <CircularProgress percentage={pace.percentage} color={pace.strokeColor} size={100} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div 
                      className={`text-2xl font-bold ${pace.color}`}
                      key={metrics.pace}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {metrics.pace > 0 ? metrics.pace : '--'}
                    </motion.div>
                    <div className="text-xs text-gray-500">WPM</div>
                  </div>
                </div>
                
                <motion.div 
                  className={`text-sm font-semibold ${pace.color} px-3 py-1 rounded-full ${pace.bgColor} border border-current/20`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {pace.text}
                </motion.div>
              </div>
            </div>
          </motion.div>
          
          {/* Filler Words Metric */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-gray-800/60 to-gray-900/60 border border-gray-700/50 hover:border-orange-500/50 transition-all duration-300">
              {/* Hover glow effect */}
              <div className={`absolute inset-0 ${metrics.fillerWords > 0 ? 'bg-orange-400/20' : 'bg-gray-400/10'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="relative z-10 flex flex-col items-center">
                {/* Icon */}
                <div className="mb-3 p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-yellow-500/20">
                  <svg className="w-6 h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                
                <div className="text-xs text-gray-400 uppercase font-semibold tracking-wider mb-4">Filler Words</div>
                
                {/* Circular progress */}
                <div className="relative mb-4">
                  <CircularProgress percentage={fillerPercentage} color={fillerColor} size={100} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div 
                      className={`text-2xl font-bold ${metrics.fillerWords > 5 ? 'text-orange-400' : metrics.fillerWords > 0 ? 'text-yellow-400' : 'text-green-400'}`}
                      key={metrics.fillerWords}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {metrics.fillerWords}
                    </motion.div>
                    <div className="text-xs text-gray-500">Count</div>
                  </div>
                </div>
                
                <motion.div 
                  className={`text-sm font-semibold px-3 py-1 rounded-full border border-current/20 ${
                    metrics.fillerWords === 0 ? 'text-green-400 bg-green-400/20' :
                    metrics.fillerWords <= 3 ? 'text-yellow-400 bg-yellow-400/20' :
                    'text-orange-400 bg-orange-400/20'
                  }`}
                  animate={metrics.fillerWords > 5 ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  {metrics.fillerWords === 0 ? 'Great!' : metrics.fillerWords <= 3 ? 'Good' : 'Watch out'}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};