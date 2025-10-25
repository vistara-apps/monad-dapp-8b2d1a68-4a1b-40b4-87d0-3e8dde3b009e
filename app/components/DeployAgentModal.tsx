'use client';

import { useState } from 'react';
import { Strategy } from '../types';
import StrategySelector from './StrategySelector';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface DeployAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeploy: (config: AgentConfig) => void;
  strategies: Strategy[];
}

export interface AgentConfig {
  name: string;
  strategyId: string;
  assetPair: string;
  initialCapital: string;
  stopLoss: number;
  takeProfit: number;
  riskTolerance: 'low' | 'medium' | 'high';
  vibeInfluence: number;
}

export default function DeployAgentModal({ isOpen, onClose, onDeploy, strategies }: DeployAgentModalProps) {
  const [config, setConfig] = useState<AgentConfig>({
    name: '',
    strategyId: '',
    assetPair: 'ETH/USDT',
    initialCapital: '1.0',
    stopLoss: 5,
    takeProfit: 10,
    riskTolerance: 'medium',
    vibeInfluence: 50,
  });

  if (!isOpen) return null;

  const handleDeploy = () => {
    if (!config.name || !config.strategyId) {
      alert('Please fill in all required fields');
      return;
    }
    onDeploy(config);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Deploy New Agent</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Agent Name</label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig({ ...config, name: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="My Trading Agent"
            />
          </div>

          <StrategySelector
            strategies={strategies}
            selectedStrategy={config.strategyId}
            onSelect={(strategyId) => setConfig({ ...config, strategyId })}
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Asset Pair</label>
              <select
                value={config.assetPair}
                onChange={(e) => setConfig({ ...config, assetPair: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option>ETH/USDT</option>
                <option>BTC/USDT</option>
                <option>SOL/USDT</option>
                <option>MATIC/USDT</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Initial Capital (MON)</label>
              <input
                type="number"
                step="0.1"
                value={config.initialCapital}
                onChange={(e) => setConfig({ ...config, initialCapital: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Stop Loss (%)</label>
              <input
                type="number"
                value={config.stopLoss}
                onChange={(e) => setConfig({ ...config, stopLoss: Number(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Take Profit (%)</label>
              <input
                type="number"
                value={config.takeProfit}
                onChange={(e) => setConfig({ ...config, takeProfit: Number(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Risk Tolerance</label>
            <div className="grid grid-cols-3 gap-2">
              {(['low', 'medium', 'high'] as const).map((risk) => (
                <button
                  key={risk}
                  onClick={() => setConfig({ ...config, riskTolerance: risk })}
                  className={`px-4 py-2 rounded-lg capitalize transition-colors ${
                    config.riskTolerance === risk
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {risk}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Vibe Influence: {config.vibeInfluence}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={config.vibeInfluence}
              onChange={(e) => setConfig({ ...config, vibeInfluence: Number(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Technical Only</span>
              <span>Balanced</span>
              <span>Sentiment Driven</span>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-900 border-t border-gray-700 p-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDeploy}
            className="flex-1 bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors"
          >
            Deploy Agent
          </button>
        </div>
      </div>
    </div>
  );
}
