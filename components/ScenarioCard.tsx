
import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Scenario } from '../types';
import { BrainIcon } from './icons';

interface ScenarioCardProps {
  scenario: Scenario;
  onSelect: () => void;
  index?: number;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({ scenario, onSelect, index = 0 }) => {
  const Icon = scenario.icon || BrainIcon;
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);
  
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };
  
  // Color schemes for each card
  const colorSchemes = [
    { from: 'from-purple-500/20', to: 'to-pink-500/20', glow: 'rgba(168, 85, 247, 0.4)' },
    { from: 'from-blue-500/20', to: 'to-cyan-500/20', glow: 'rgba(59, 130, 246, 0.4)' },
    { from: 'from-orange-500/20', to: 'to-red-500/20', glow: 'rgba(249, 115, 22, 0.4)' },
    { from: 'from-green-500/20', to: 'to-emerald-500/20', glow: 'rgba(34, 197, 94, 0.4)' },
  ];
  
  const colorScheme = colorSchemes[index % colorSchemes.length];
  
  return (
    <motion.div
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-gray-700/50 cursor-pointer flex flex-col justify-between overflow-hidden h-full"
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -12, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Animated border glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(120deg, ${colorScheme.glow}, transparent, ${colorScheme.glow})`,
          filter: 'blur(10px)',
        }}
        animate={isHovered ? { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      {/* Inner border */}
      <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-md" />
      
      {/* Animated background gradient on hover */}
      <motion.div 
        className={`absolute inset-0 bg-gradient-to-br ${colorScheme.from} ${colorScheme.to} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        animate={isHovered ? { 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        } : {}}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
      {/* Shimmer effect on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-50"
        style={{
          background: 'linear-gradient(110deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
        }}
        animate={isHovered ? { x: [-200, 400] } : {}}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
      />
      
      {/* Floating particles on hover */}
      {isHovered && [...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: '100%',
          }}
          animate={{
            y: [-20, -200],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeOut"
          }}
        />
      ))}
      
      <div className="relative z-10">
        <div className="flex items-center mb-3">
          <motion.div
            className={`relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${colorScheme.from.replace('/20', '')} ${colorScheme.to.replace('/20', '')} shadow-lg mr-3 overflow-hidden`}
            whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Icon shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: [-100, 200] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
            <Icon className="w-7 h-7 text-white relative z-10" />
          </motion.div>
          <motion.h3 
            className="text-xl font-bold text-gray-100 group-hover:text-white transition-colors"
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          >
            {scenario.title}
          </motion.h3>
        </div>
        <motion.p 
          className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed text-sm"
          animate={isHovered ? { x: 5 } : { x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {scenario.description}
        </motion.p>
        
        {/* Feature badges */}
        {scenario.features && Object.values(scenario.features).some(v => v) && (
          <motion.div 
            className="flex flex-wrap gap-2 mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {scenario.features.showTimer && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-medium">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Timer
              </span>
            )}
            {scenario.features.showConfidenceMeter && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-medium">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Confidence
              </span>
            )}
            {scenario.features.showStressMeter && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Stress
              </span>
            )}
            {scenario.features.showInvestmentMeter && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Investment
              </span>
            )}
            {scenario.features.showKeyPointsTracker && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-medium">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Key Points
              </span>
            )}
            {scenario.features.showRapportScore && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-medium">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Rapport
              </span>
            )}
          </motion.div>
        )}
      </div>
      
      <div className="mt-6 relative z-10">
        <motion.div 
          className="flex items-center justify-between group/btn bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 group-hover:from-brand-primary/20 group-hover:to-brand-secondary/20 px-4 py-3 rounded-lg border border-brand-primary/30 group-hover:border-brand-primary/60 transition-all"
          whileHover={{ x: 5 }}
        >
          <span className="text-sm font-semibold text-brand-primary group-hover:text-brand-secondary transition-colors">
            Start Practicing
          </span>
          <motion.div
            animate={{ 
              x: isHovered ? [0, 5, 0] : 0,
            }}
            transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0 }}
          >
            <svg 
              className="w-5 h-5 text-brand-primary group-hover:text-brand-secondary transition-colors" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};