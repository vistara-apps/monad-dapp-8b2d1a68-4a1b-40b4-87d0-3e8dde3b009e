'use client';

import { Agent } from '../types';
import { PlayIcon, PauseIcon, ExclamationTriangleIcon, ChartBarIcon } from '@heroicons/react/24/solid';

interface AgentCardProps {
  agent: Agent;
  onPause: (agentId: string) => void;
  onResume: (agentId: string) => void;
  onViewDetails: (agentId: string) => void;
}

export default function AgentCard({ agent, onPause, onResume, onViewDetails }: AgentCardProps) {
  const statusColors = {
    running: 'bg-green-500',
    paused: 'bg-yellow-500',
    errored: 'bg-red-500',
  };

  const statusIcons = {
    running: PlayIcon,
    paused: PauseIcon,
    errored: ExclamationTriangleIcon,
  };

  const StatusIcon = statusIcons[agent.currentStatus];

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-white">{agent.name}</h3>
            <div className={`${statusColors[agent.currentStatus]} px-2 py-1 rounded-full flex items-center gap-1`}>
              <StatusIcon className="w-3 h-3 text-white" />
              <span className="text-xs text-white capitalize">{agent.currentStatus}</span>
            </div>
          </div>
          <p className="text-sm text-gray-400">{agent.assetPair}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Current Balance</p>
          <p className="text-lg font-bold text-white">{agent.currentBalance} MON</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">P/L</p>
          <p className={`text-lg font-bold ${agent.profitLossPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {agent.profitLossPercent >= 0 ? '+' : ''}{agent.profitLossPercent.toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Trades</p>
          <p className="text-lg font-bold text-white">{agent.tradesExecuted}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Risk Level</p>
          <p className="text-lg font-bold text-white capitalize">{agent.riskTolerance}</p>
        </div>
      </div>

      <div className="flex gap-2">
        {agent.currentStatus === 'running' ? (
          <button
            onClick={() => onPause(agent.agentId)}
            className="flex-1 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
          >
            Pause
          </button>
        ) : (
          <button
            onClick={() => onResume(agent.agentId)}
            className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            Resume
          </button>
        )}
        <button
          onClick={() => onViewDetails(agent.agentId)}
          className="flex-1 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center gap-2"
        >
          <ChartBarIcon className="w-5 h-5" />
          Details
        </button>
      </div>
    </div>
  );
}
