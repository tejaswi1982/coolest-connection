'use client';

import { useState } from 'react';
import { ScoredConnection } from '@/lib/types';
import { Explanation } from '@/lib/explain';

interface ResultCardProps {
  winner: ScoredConnection;
  explanation: Explanation;
  topFive: ScoredConnection[];
  totalConnections: number;
}

export default function ResultCard({ winner, explanation, topFive, totalConnections }: ResultCardProps) {
  const [showDebug, setShowDebug] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(explanation.messageOpener);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Main Result Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="text-center mb-6">
          <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            Analyzed {totalConnections} connections
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Your Coolest Connection is:
          </h2>
          <h1 className="text-5xl font-bold text-blue-600 mb-4">
            {winner.fullName}
          </h1>
        </div>

        {/* Profile Info */}
        <div className="flex flex-col items-center space-y-2 mb-6 pb-6 border-b border-gray-200">
          {winner.position && (
            <p className="text-lg text-gray-700 font-medium">{winner.position}</p>
          )}
          {winner.company && (
            <p className="text-lg text-gray-600">{winner.company}</p>
          )}
          {winner.profileUrl && (
            <a 
              href={winner.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-2"
            >
              View LinkedIn Profile
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>

        {/* Why This Pick */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Why this pick?</h3>
          <ul className="space-y-2">
            {explanation.whyBullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-gray-700">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Best Reason */}
        <div className="mb-6 bg-green-50 rounded-lg p-4 border border-green-200">
          <h3 className="text-sm font-semibold text-green-900 mb-2">Best reason to reach out:</h3>
          <p className="text-gray-700">{explanation.bestReason}</p>
        </div>

        {/* Message Opener */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900">Message opener:</h3>
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          </div>
          <p className="text-gray-800 italic leading-relaxed">{explanation.messageOpener}</p>
        </div>
      </div>

      {/* Debug Section */}
      <div className="bg-gray-50 rounded-lg border border-gray-200">
        <button
          onClick={() => setShowDebug(!showDebug)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-100 transition-colors rounded-lg"
        >
          <span className="text-sm font-medium text-gray-700">
            See Top 5 (debug)
          </span>
          <svg 
            className={`w-5 h-5 text-gray-500 transition-transform ${showDebug ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {showDebug && (
          <div className="px-6 pb-4 space-y-3">
            {topFive.map((conn, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">#{idx + 1}</span>
                      <span className="font-medium text-gray-900">{conn.fullName}</span>
                    </div>
                    {conn.position && (
                      <p className="text-sm text-gray-600">{conn.position}</p>
                    )}
                    {conn.company && (
                      <p className="text-sm text-gray-500">{conn.company}</p>
                    )}
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-lg font-bold text-blue-600">{conn.score.toFixed(1)}</div>
                    <div className="text-xs text-gray-500 space-y-0.5">
                      <div>I: {conn.influenceScore}</div>
                      <div>M: {conn.modeFitScore}</div>
                      <div>F: {conn.freshnessScore}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
