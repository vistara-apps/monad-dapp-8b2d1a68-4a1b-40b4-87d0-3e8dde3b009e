'use client';

import { Strategy } from '../types';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

interface StrategySelectorProps {
  strategies: Strategy[];
  selectedStrategy: string | null;
  onSelect: (strategyId: string) => void;
}

export default function StrategySelector({ strategies, selectedStrategy, onSelect }: StrategySelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-white mb-4">Select Strategy</h3>
      {strategies.map((strategy) => (
        <div
          key={strategy.strategyId}
          onClick={() => onSelect(strategy.strategyId)}
          className={`bg-gray-800 rounded-lg p-4 border-2 cursor-pointer transition-all ${
            selectedStrategy === strategy.strategyId
              ? 'border-purple-500 bg-gray-700'
              : 'border-gray-700 hover:border-gray-600'
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="text-white font-bold">{strategy.name}</h4>
                {selectedStrategy === strategy.strategyId && (
                  <CheckCircleIcon className="w-5 h-5 text-purple-500" />
                )}
              </div>
              <p className="text-sm text-gray-400 mb-2">{strategy.description}</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-gray-400">Type: <span className="text-white capitalize">{strategy.type}</span></span>
                <span className="text-gray-400">Performance: <span className="text-green-400">+{strategy.performance}%</span></span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
