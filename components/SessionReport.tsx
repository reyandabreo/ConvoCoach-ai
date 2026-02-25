import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { SessionReportData, AppState } from '../types';
import { ArrowLeftIcon, BriefcaseIcon, ChatBubblesIcon, WaveformIcon, SparklesIcon, TargetIcon } from './icons';
import { NavigationContext } from '../App';

interface ScoreCircleProps {
  score: number;
}
const ScoreCircle: React.FC<ScoreCircleProps> = ({ score }) => {
  const getColors = (s: number) => {
    if (s >= 80) return { text: "text-green-400", stroke: "#4ade80", glow: "rgba(74, 222, 128, 0.4)" };
    if (s >= 50) return { text: "text-yellow-400", stroke: "#fbbf24", glow: "rgba(251, 191, 36, 0.4)" };
    return { text: "text-red-400", stroke: "#f87171", glow: "rgba(248, 113, 113, 0.4)" };
  };
  const colors = getColors(score);
  const strokeWidth = 6;
  const radius = 54;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  
  return (
    <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ boxShadow: `0 0 30px ${colors.glow}` }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
        {/* Background circle */}
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="rgba(75, 85, 99, 0.3)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <motion.circle
          cx="64"
          cy="64"
          r={radius}
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          style={{
            strokeDasharray: circumference,
            filter: `drop-shadow(0 0 8px ${colors.glow})`,
          }}
        />
      </svg>
      
      {/* Score text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div 
          className={`text-3xl font-bold ${colors.text}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8, type: "spring", bounce: 0.5 }}
        >
          {score}
        </motion.div>
        <motion.div
          className="text-xs text-gray-500 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          /100
        </motion.div>
      </div>
      
      {/* Inner glow */}
      <motion.div
        className="absolute inset-8 rounded-full"
        style={{ background: `radial-gradient(circle, ${colors.glow}, transparent)` }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
  );
};


export const SessionReport: React.FC<{ report: SessionReportData; onRestart: () => void, onBack: () => void }> = ({ report, onRestart, onBack }) => {
  const { clarityAndDelivery, fluencyAndLanguage, conversationalSkills, overallFeedback } = report;

  const turnTaking = conversationalSkills.turnTaking;

  const categoryCards = [
      {
          title: "Clarity & Delivery",
          score: clarityAndDelivery.score,
          icon: WaveformIcon,
          content: (
             <div className="mt-4 space-y-2 text-sm text-gray-400">
                <p>{clarityAndDelivery.pace.feedback}</p>
                <p>{clarityAndDelivery.fillerWords.feedback}</p>
              </div>
          )
      },
      {
          title: "Fluency & Language",
          score: fluencyAndLanguage.score,
          icon: ChatBubblesIcon,
           content: (
             <div className="mt-4 space-y-2 text-sm text-gray-400">
                <p>{fluencyAndLanguage.grammar.feedback}</p>
                <p>{fluencyAndLanguage.vocabulary.feedback}</p>
              </div>
          )
      },
      {
          title: "Conversational Skills",
          score: conversationalSkills.score,
          icon: BriefcaseIcon,
          content: (
            <div className="w-full mt-4 text-sm text-gray-400">
                <p className="mb-3">{turnTaking.feedback}</p>
                 <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-indigo-400">You</span>
                        <span className="font-semibold text-teal-400">Leo (AI)</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-4 flex overflow-hidden">
                        <div className="bg-indigo-500 h-full" style={{ width: `${turnTaking.user}%` }} title={`You spoke ${turnTaking.user}% of the time`}></div>
                        <div className="bg-teal-500 h-full" style={{ width: `${turnTaking.ai}%` }} title={`Leo spoke ${turnTaking.ai}% of the time`}></div>
                    </div>
                     <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-indigo-400">{turnTaking.user}%</span>
                        <span className="font-semibold text-teal-400">{turnTaking.ai}%</span>
                    </div>
                </div>
            </div>
          )
      }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 sm:p-8 text-gray-100 relative overflow-hidden">
      {/* Animated background gradients */}
      <motion.div 
        className="absolute top-0 left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl"
        animate={{ 
          x: [0, -30, 0],
          y: [0, -50, 0],
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.button 
        onClick={onBack} 
        className="absolute top-6 left-6 px-4 py-2 bg-gradient-to-r from-gray-800/80 to-gray-900/80 backdrop-blur-md text-gray-100 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-300 flex items-center gap-2 border border-gray-700/50 hover:border-gray-600 shadow-lg z-10 group overflow-hidden"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
          animate={{ x: [-100, 300] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
        />
        <motion.div
          animate={{ x: [0, -3, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <ArrowLeftIcon className="w-5 h-5 relative z-10" />
        </motion.div>
        <span className="relative z-10 font-semibold">Back to Modes</span>
      </motion.button>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div 
          className="relative glass p-8 sm:p-10 mb-10 rounded-3xl backdrop-blur-xl shadow-2xl border border-gray-700/50 overflow-hidden group"
          initial={{ opacity: 0, y: -30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100"
            style={{
              background: 'linear-gradient(110deg, transparent 0%, rgba(168, 85, 247, 0.15) 50%, transparent 100%)'
            }}
            animate={{ x: [-200, 600] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-transparent rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-tr-full" />
          
          <div className="relative z-10">
            {/* Trophy icon */}
            <motion.div
              className="flex justify-center mb-4"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.5 }}
            >
              <div className="p-4 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
                <svg className="w-12 h-12 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-4xl sm:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 via-pink-300 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Your ConvoCoach Report
            </motion.h1>
            <motion.p 
              className="text-center text-gray-300 max-w-2xl mx-auto leading-relaxed text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {overallFeedback}
            </motion.p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {categoryCards.map((card, index) => {
            const colors = [
              { from: 'from-purple-500/10', to: 'to-pink-500/10', border: 'border-purple-500/30', icon: 'from-purple-500 to-pink-500' },
              { from: 'from-blue-500/10', to: 'to-cyan-500/10', border: 'border-blue-500/30', icon: 'from-blue-500 to-cyan-500' },
              { from: 'from-orange-500/10', to: 'to-red-500/10', border: 'border-orange-500/30', icon: 'from-orange-500 to-red-500' },
            ];
            const colorScheme = colors[index];
            
            return (
              <motion.div 
                key={card.title} 
                className={`group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-md p-6 rounded-2xl border ${colorScheme.border} hover:border-opacity-60 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center overflow-hidden`}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.15, type: "spring", bounce: 0.3 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                {/* Animated gradient background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${colorScheme.from} ${colorScheme.to} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-50"
                  style={{
                    background: 'linear-gradient(110deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)'
                  }}
                  animate={{ x: [-200, 400] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                />
                
                <div className="relative z-10 w-full">
                  {/* Icon and title */}
                  <motion.div 
                    className="flex flex-col items-center mb-6"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.15 }}
                  >
                    <motion.div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${colorScheme.icon} shadow-lg mb-3`}
                      whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <card.icon className="w-7 h-7 text-white"/>
                    </motion.div>
                    <h2 className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors">{card.title}</h2>
                  </motion.div>
                  
                  <ScoreCircle score={card.score} />
                  {card.content}
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-6">
          {fluencyAndLanguage.grammar.errors.length > 0 && (
            <motion.div 
              className="relative glass p-6 rounded-2xl border border-red-500/30 backdrop-blur-md shadow-xl overflow-hidden group"
              initial={{ opacity: 0, x: -30, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.2, type: "spring" }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <motion.div
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-orange-600 shadow-lg shadow-red-500/30 mr-3"
                    whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <TargetIcon className="w-6 h-6 text-white"/>
                  </motion.div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Grammar Spotlight</h3>
                </div>
                <ul className="space-y-4">
                  {fluencyAndLanguage.grammar.errors.map((e, i) => (
                    <motion.li 
                      key={i} 
                      className="relative p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-red-400/50 transition-all duration-300 group/item"
                      initial={{ opacity: 0, x: -20, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ duration: 0.4, delay: 1.3 + i * 0.1 }}
                      whileHover={{ x: 5, scale: 1.02 }}
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 to-orange-500 rounded-l-lg opacity-50 group-hover/item:opacity-100 transition-opacity" />
                      <div className="text-sm space-y-2 pl-3">
                        <p><span className="text-red-400 font-bold">You said:</span> <span className="text-gray-300">"{e.incorrect}"</span></p>
                        <p><span className="text-green-400 font-bold">Correction:</span> <span className="text-gray-300">"{e.correct}"</span></p>
                        <p className="text-gray-400 text-xs italic mt-2 border-t border-gray-700/50 pt-2">{e.explanation}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
          {fluencyAndLanguage.vocabulary.upgrades.length > 0 && (
            <motion.div 
              className="relative glass p-6 rounded-2xl border border-purple-500/30 backdrop-blur-md shadow-xl overflow-hidden group"
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.3, type: "spring" }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <motion.div
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/30 mr-3"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <SparklesIcon className="w-6 h-6 text-white"/>
                  </motion.div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Vocabulary Upgrades</h3>
                </div>
                <ul className="space-y-4">
                  {fluencyAndLanguage.vocabulary.upgrades.map((u, i) => (
                    <motion.li 
                      key={i} 
                      className="relative p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-purple-400/50 transition-all duration-300 group/item overflow-hidden"
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4, delay: 1.4 + i * 0.1 }}
                      whileHover={{ x: 5, scale: 1.02 }}
                    >
                      {/* Shimmer on hover */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover/item:opacity-100"
                        style={{
                          background: 'linear-gradient(110deg, transparent 0%, rgba(168, 85, 247, 0.1) 50%, transparent 100%)'
                        }}
                        animate={{ x: [-200, 400] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      
                      <div className="relative z-10 text-sm">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-1">
                            <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-300">
                              Instead of <span className="font-bold text-yellow-400 px-2 py-0.5 bg-yellow-400/10 rounded">"{u.original}"</span>, try <span className="font-bold text-purple-400 px-2 py-0.5 bg-purple-400/10 rounded">"{u.suggestion}"</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </div>

        <motion.div 
          className="flex justify-center mt-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <motion.button
            onClick={onRestart}
            className="group relative px-10 py-5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 overflow-hidden border border-purple-400/30"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: [-200, 500] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
            
            {/* Sparkles */}
            <motion.div
              className="absolute top-1/2 left-1/4 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100"
              animate={{ 
                scale: [0, 1, 0],
                y: [-20, -40],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
              className="absolute top-1/2 right-1/4 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100"
              animate={{ 
                scale: [0, 1, 0],
                y: [-20, -40],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            />
            
            <span className="relative z-10 flex items-center gap-3">
              🎯 Practice Another Scenario
              <motion.svg 
                className="w-6 h-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};