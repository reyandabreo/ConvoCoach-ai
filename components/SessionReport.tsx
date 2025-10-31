import React, { useContext } from 'react';
import { SessionReportData, AppState } from '../types';
import { ArrowLeftIcon, BriefcaseIcon, ChatBubblesIcon, WaveformIcon, SparklesIcon, TargetIcon } from './icons';
import { NavigationContext } from '../App';

interface ScoreCircleProps {
  score: number;
}
const ScoreCircle: React.FC<ScoreCircleProps> = ({ score }) => {
  const getColor = (s: number) => {
    if (s >= 80) return "text-green-400";
    if (s >= 50) return "text-yellow-400";
    return "text-red-400";
  };
  const color = getColor(score);
  return (
    <div className={`relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center`}>
      <svg className="w-full h-full" viewBox="0 0 36 36">
        <path
          className="text-gray-700"
          d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none" stroke="currentColor" strokeWidth="2"
        />
        <path
          className={`${color} transition-all duration-500`}
          d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none" stroke="currentColor" strokeWidth="2"
          strokeDasharray={`${score}, 100`}
        />
      </svg>
      <div className={`absolute text-xl sm:text-2xl font-bold ${color}`}>{score}</div>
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
    <div className="min-h-screen bg-gray-900 p-4 sm:p-8 text-gray-100 relative">
       <button onClick={onBack} className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors flex items-center group">
         <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
         Back to Modes
      </button>
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-8 shadow-lg">
             <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2 text-white">Your ConvoCoach Report</h1>
             <p className="text-center text-gray-300 max-w-2xl mx-auto">{overallFeedback}</p>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {categoryCards.map(card => (
                 <div key={card.title} className="bg-gray-800 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                    <div className="flex items-center justify-center mb-4 text-gray-300">
                        <card.icon className="w-6 h-6 mr-3 text-brand-secondary"/>
                        <h2 className="text-xl font-semibold">{card.title}</h2>
                    </div>
                    <ScoreCircle score={card.score} />
                    {card.content}
                </div>
            ))}
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-6">
           {fluencyAndLanguage.grammar.errors.length > 0 && (
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center mb-4">
                    <TargetIcon className="w-6 h-6 mr-3 text-red-400"/>
                    <h3 className="text-lg font-semibold">Grammar Spotlight</h3>
                </div>
                <ul className="space-y-4">
                {fluencyAndLanguage.grammar.errors.map((e, i) => (
                    <li key={i} className="text-sm border-l-2 border-gray-700 pl-4">
                        <p><span className="text-red-400 font-semibold">You said:</span> "{e.incorrect}"</p>
                        <p><span className="text-green-400 font-semibold">Correction:</span> "{e.correct}"</p>
                        <p className="text-gray-400 mt-1">{e.explanation}</p>
                    </li>
                ))}
                </ul>
            </div>
           )}
           {fluencyAndLanguage.vocabulary.upgrades.length > 0 && (
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center mb-4">
                    <SparklesIcon className="w-6 h-6 mr-3 text-purple-400"/>
                    <h3 className="text-lg font-semibold">Vocabulary Upgrades</h3>
                </div>
                <ul className="space-y-3">
                {fluencyAndLanguage.vocabulary.upgrades.map((u, i) => (
                    <li key={i} className="text-sm p-3 bg-gray-900/50 rounded-md">
                        Instead of "<span className="font-semibold text-yellow-400">{u.original}</span>", you could say "<span className="font-semibold text-purple-400">{u.suggestion}</span>".
                    </li>
                ))}
                </ul>
            </div>
           )}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={onRestart}
            className="bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-8 rounded-full transition-colors duration-300"
          >
            Practice Another Scenario
          </button>
        </div>
      </div>
    </div>
  );
};