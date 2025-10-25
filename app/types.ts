export interface Agent {
  agentId: string;
  name: string;
  strategyId: string;
  assetPair: string;
  currentStatus: 'running' | 'paused' | 'errored';
  deployedContractAddress: string;
  initialCapital: string;
  currentBalance: string;
  profitLoss: string;
  profitLossPercent: number;
  stopLossLevel: number;
  takeProfitLevel: number;
  riskTolerance: 'low' | 'medium' | 'high';
  vibeInfluenceWeight: number;
  tradesExecuted: number;
  lastTradeTime?: number;
}

export interface Strategy {
  strategyId: string;
  name: string;
  description: string;
  type: 'momentum' | 'mean-reversion' | 'arbitrage' | 'sentiment';
  parameters: Record<string, any>;
  vibeInfluenceWeight: number;
  performance: number;
}

export interface TradeRecord {
  tradeId: string;
  agentId: string;
  timestamp: number;
  assetPair: string;
  action: 'buy' | 'sell';
  amount: string;
  price: string;
  fiatValue: string;
  txHash: string;
  vibeScoreAtTrade: number;
}

export interface VibeScore {
  assetPair: string;
  timestamp: number;
  score: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  sources: {
    social: number;
    news: number;
    onChain: number;
  };
}
