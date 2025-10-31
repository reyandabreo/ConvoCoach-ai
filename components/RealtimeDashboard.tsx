import React from 'react';
import { RealtimeMetrics } from '../types';

interface RealtimeDashboardProps {
  metrics: RealtimeMetrics;
}

const getPaceFeedback = (wpm: number) => {
  if (wpm === 0) return { text: "...", color: "text-gray-400" };
  if (wpm < 100) return { text: "Slow", color: "text-blue-400" };
  if (wpm > 170) return { text: "Fast", color: "text-red-400" };
  return { text: "Good", color: "text-green-400" };
};


export const RealtimeDashboard: React.FC<RealtimeDashboardProps> = ({ metrics }) => {
  const pace = getPaceFeedback(metrics.pace);

  return (
    <div className="w-full max-w-md mx-auto bg-gray-800/50 backdrop-blur-sm p-2 rounded-lg border border-gray-700 grid grid-cols-2 gap-4 items-center mb-4">
      <div className="text-center">
        <div className="text-xs text-gray-400 uppercase font-semibold">Pace (WPM)</div>
        <div className={`text-base sm:text-lg font-bold ${pace.color}`}>{metrics.pace > 0 ? metrics.pace : '--'} <span className="text-sm font-normal">{pace.text}</span></div>
      </div>
      
      <div className="text-center">
        <div className="text-xs text-gray-400 uppercase font-semibold">Filler Words</div>
        <div className="text-xl sm:text-2xl font-bold text-white">{metrics.fillerWords}</div>
      </div>
    </div>
  );
};