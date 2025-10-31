
import React from 'react';
import { Scenario } from '../types';
import { BrainIcon } from './icons';

interface ScenarioCardProps {
  scenario: Scenario;
  onSelect: () => void;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({ scenario, onSelect }) => {
  const Icon = scenario.icon || BrainIcon;
  return (
    <div
      onClick={onSelect}
      className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-brand-primary/30 border border-gray-700 hover:border-brand-primary transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center mb-3">
          <Icon className="w-6 h-6 text-brand-secondary mr-3" />
          <h3 className="text-xl font-bold text-gray-100">{scenario.title}</h3>
        </div>
        <p className="text-gray-300">{scenario.description}</p>
      </div>
      <div className="mt-4">
        <span className="text-sm font-medium text-brand-primary hover:text-brand-secondary transition-colors">
          Start Practicing &rarr;
        </span>
      </div>
    </div>
  );
};