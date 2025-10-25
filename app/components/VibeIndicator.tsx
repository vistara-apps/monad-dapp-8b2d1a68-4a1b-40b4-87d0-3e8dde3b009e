'use client';

import { VibeScore } from '../types';
import { FaceSmileIcon, FaceFrownIcon, MinusIcon } from '@heroicons/react/24/solid';

interface VibeIndicatorProps {
  vibeScore: VibeScore;
}

export default function VibeIndicator({ vibeScore }: VibeIndicatorProps) {
  const sentimentIcons = {
    positive: FaceSmileIcon,
    neutral: MinusIcon,
    negative: FaceFrownIcon,
  };

  const sentimentColors = {
    positive: 'text-green-400',
    neutral: 'text-yellow-400',
    negative: 'text-red-400',
  };

  const SentimentIcon = sentimentIcons[vibeScore.sentiment];

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">Market Vibe</h3>
        <div className="flex items-center gap-2">
          <SentimentIcon className={`w-6 h-6 ${sentimentColors[vibeScore.sentiment]}`} />
          <span className={`text-2xl font-bold ${sentimentColors[vibeScore.sentiment]}`}>
            {vibeScore.score.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">Social Media</span>
            <span className="text-white">{vibeScore.sources.social.toFixed(1)}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-purple-500 h-2 rounded-full transition-all"
              style={{ width: `${(vibeScore.sources.social / 10) * 100}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">News Sentiment</span>
            <span className="text-white">{vibeScore.sources.news.toFixed(1)}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${(vibeScore.sources.news / 10) * 100}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">On-Chain Activity</span>
            <span className="text-white">{vibeScore.sources.onChain.toFixed(1)}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${(vibeScore.sources.onChain / 10) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-4">
        Last updated: {new Date(vibeScore.timestamp).toLocaleTimeString()}
      </p>
    </div>
  );
}
