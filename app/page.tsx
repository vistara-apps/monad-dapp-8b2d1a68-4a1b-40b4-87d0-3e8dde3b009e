'use client';

import { useState } from 'react';
import { useAccount, useSwitchChain, useWriteContract } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from './providers';
import Header from './components/Header';
import AgentCard from './components/AgentCard';
import VibeIndicator from './components/VibeIndicator';
import DeployAgentModal, { AgentConfig } from './components/DeployAgentModal';
import { Agent, Strategy, VibeScore } from './types';
import { PlusIcon, ChartBarIcon, CogIcon } from '@heroicons/react/24/outline';

// Mock data
const mockStrategies: Strategy[] = [
  {
    strategyId: '1',
    name: 'Momentum Rider',
    description: 'Follows strong price trends with dynamic position sizing',
    type: 'momentum',
    parameters: {},
    vibeInfluenceWeight: 0.3,
    performance: 12.5,
  },
  {
    strategyId: '2',
    name: 'Mean Reversion Pro',
    description: 'Capitalizes on price deviations from moving averages',
    type: 'mean-reversion',
    parameters: {},
    vibeInfluenceWeight: 0.5,
    performance: 8.3,
  },
  {
    strategyId: '3',
    name: 'Sentiment Surfer',
    description: 'Heavily weighted towards social sentiment and news analysis',
    type: 'sentiment',
    parameters: {},
    vibeInfluenceWeight: 0.8,
    performance: 15.7,
  },
];

const mockVibeScore: VibeScore = {
  assetPair: 'ETH/USDT',
  timestamp: Date.now(),
  score: 7.2,
  sentiment: 'positive',
  sources: {
    social: 7.5,
    news: 6.8,
    onChain: 7.3,
  },
};

export default function Home() {
  const { address, isConnected, chain } = useAccount();
  const { switchChain } = useSwitchChain();
  const { writeContract } = useWriteContract();
  
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'agents' | 'strategies'>('agents');

  const handleDeployAgent = async (config: AgentConfig) => {
    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    // In production, this would deploy a smart contract
    const newAgent: Agent = {
      agentId: `agent-${Date.now()}`,
      name: config.name,
      strategyId: config.strategyId,
      assetPair: config.assetPair,
      currentStatus: 'running',
      deployedContractAddress: `0x${Math.random().toString(16).slice(2, 42)}`,
      initialCapital: config.initialCapital,
      currentBalance: config.initialCapital,
      profitLoss: '0',
      profitLossPercent: 0,
      stopLossLevel: config.stopLoss,
      takeProfitLevel: config.takeProfit,
      riskTolerance: config.riskTolerance,
      vibeInfluenceWeight: config.vibeInfluence / 100,
      tradesExecuted: 0,
    };

    setAgents([...agents, newAgent]);
  };

  const handlePauseAgent = (agentId: string) => {
    setAgents(agents.map(agent => 
      agent.agentId === agentId ? { ...agent, currentStatus: 'paused' as const } : agent
    ));
  };

  const handleResumeAgent = (agentId: string) => {
    setAgents(agents.map(agent => 
      agent.agentId === agentId ? { ...agent, currentStatus: 'running' as const } : agent
    ));
  };

  const handleViewDetails = (agentId: string) => {
    console.log('View details for agent:', agentId);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-900">
        <Header />
        <div className="max-w-7xl mx-auto px-8 py-24">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-4">Welcome to Vibe Trader</h2>
            <p className="text-xl text-gray-400 mb-8">
              Deploy AI-powered trading agents influenced by real-time market sentiment
            </p>
            <div className="bg-gray-800 rounded-xl p-8 max-w-md mx-auto border border-gray-700">
              <p className="text-gray-300 mb-6">Connect your wallet to get started</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-purple-500 mb-2">10,000+</div>
                  <div className="text-sm text-gray-400">TPS</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-500 mb-2">&lt;1s</div>
                  <div className="text-sm text-gray-400">Finality</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-500 mb-2">24/7</div>
                  <div className="text-sm text-gray-400">Trading</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <p className="text-sm text-gray-400 mb-2">Active Agents</p>
            <p className="text-3xl font-bold text-white">{agents.filter(a => a.currentStatus === 'running').length}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <p className="text-sm text-gray-400 mb-2">Total P/L</p>
            <p className="text-3xl font-bold text-green-400">+$0.00</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <p className="text-sm text-gray-400 mb-2">Total Trades</p>
            <p className="text-3xl font-bold text-white">{agents.reduce((sum, a) => sum + a.tradesExecuted, 0)}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <p className="text-sm text-gray-400 mb-2">Network</p>
            <p className="text-lg font-bold text-purple-400">Monad Testnet</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('agents')}
                  className={`px-6 py-2 rounded-lg transition-colors ${
                    activeTab === 'agents'
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  My Agents
                </button>
                <button
                  onClick={() => setActiveTab('strategies')}
                  className={`px-6 py-2 rounded-lg transition-colors ${
                    activeTab === 'strategies'
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Strategies
                </button>
              </div>
              
              <button
                onClick={() => setIsDeployModalOpen(true)}
                className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition-colors flex items-center gap-2"
              >
                <PlusIcon className="w-5 h-5" />
                Deploy Agent
              </button>
            </div>

            {activeTab === 'agents' ? (
              agents.length === 0 ? (
                <div className="bg-gray-800 rounded-xl p-12 text-center border border-gray-700">
                  <CogIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No Agents Deployed</h3>
                  <p className="text-gray-400 mb-6">Deploy your first trading agent to get started</p>
                  <button
                    onClick={() => setIsDeployModalOpen(true)}
                    className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors inline-flex items-center gap-2"
                  >
                    <PlusIcon className="w-5 h-5" />
                    Deploy Agent
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {agents.map((agent) => (
                    <AgentCard
                      key={agent.agentId}
                      agent={agent}
                      onPause={handlePauseAgent}
                      onResume={handleResumeAgent}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              )
            ) : (
              <div className="space-y-4">
                {mockStrategies.map((strategy) => (
                  <div key={strategy.strategyId} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{strategy.name}</h3>
                        <p className="text-gray-400">{strategy.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-400">Performance</p>
                        <p className="text-2xl font-bold text-green-400">+{strategy.performance}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="bg-gray-700 px-3 py-1 rounded-full text-gray-300 capitalize">{strategy.type}</span>
                      <span className="text-gray-400">Vibe Weight: {(strategy.vibeInfluenceWeight * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <VibeIndicator vibeScore={mockVibeScore} />
            
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Win Rate</span>
                  <span className="text-white font-bold">0%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Avg Trade Duration</span>
                  <span className="text-white font-bold">-</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Best Performer</span>
                  <span className="text-white font-bold">-</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-white mb-4">Network Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Gas Price</span>
                  <span className="text-green-400">Low</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Block Time</span>
                  <span className="text-white">~1s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">TPS</span>
                  <span className="text-white">10,000+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DeployAgentModal
        isOpen={isDeployModalOpen}
        onClose={() => setIsDeployModalOpen(false)}
        onDeploy={handleDeployAgent}
        strategies={mockStrategies}
      />
    </div>
  );
}
