'use client';

import { useState } from 'react';
import { Mode } from '@/lib/types';
import { parseFile } from '@/lib/parse';
import { scoreConnections, findCoolestConnection, getTopFive } from '@/lib/score';
import { generateExplanation, getModeLabel } from '@/lib/explain';
import UploadZone from '@/components/UploadZone';
import ResultCard from '@/components/ResultCard';

type ViewState = 'landing' | 'processing' | 'results' | 'error';

export default function Home() {
  const [viewState, setViewState] = useState<ViewState>('landing');
  const [mode, setMode] = useState<Mode>('fun');
  const [error, setError] = useState<string>('');
  const [result, setResult] = useState<any>(null);
  const [connectionCount, setConnectionCount] = useState<number>(0);

  const handleFileSelect = async (file: File) => {
    setViewState('processing');
    setError('');

    try {
      // Parse file
      const connections = await parseFile(file);
      setConnectionCount(connections.length);

      // Small delay to show processing state
      await new Promise(resolve => setTimeout(resolve, 500));

      // Score connections
      const scored = scoreConnections(connections, mode);

      // Find winner
      const winner = findCoolestConnection(scored);
      const topFive = getTopFive(scored);

      // Generate explanation
      const explanation = generateExplanation(winner, mode);

      setResult({
        winner,
        explanation,
        topFive,
        totalConnections: connections.length
      });

      setViewState('results');
    } catch (err) {
      console.error('Error processing file:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setViewState('error');
    }
  };

  const handleReset = () => {
    setViewState('landing');
    setError('');
    setResult(null);
    setConnectionCount(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Coolest Connection
          </h1>
          <p className="text-xl text-gray-600">
            Find your coolest LinkedIn connection in seconds.
          </p>
        </div>

        {/* Landing View */}
        {viewState === 'landing' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="space-y-6">
                {/* Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">How it works:</h3>
                  <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
                    <li>Download your LinkedIn Connections export (CSV or XLSX)</li>
                    <li>Choose what you want this connection for</li>
                    <li>Upload your file and get instant results</li>
                  </ol>
                </div>

                {/* Mode Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    What do you want this connection for?
                  </label>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value as Mode)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  >
                    <option value="career">Career / Mentorship</option>
                    <option value="business">Business / Leads</option>
                    <option value="collab">Collab / Creative</option>
                    <option value="investing">Investing / Markets</option>
                    <option value="fun">Just for Fun</option>
                  </select>
                  <p className="mt-2 text-sm text-gray-500">
                    Selected: <span className="font-medium">{getModeLabel(mode)}</span>
                  </p>
                </div>

                {/* Upload Zone */}
                <UploadZone onFileSelect={handleFileSelect} />

                {/* Privacy Note */}
                <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>
                    <strong>100% private.</strong> No login needed. Your file is processed entirely in your browser and never sent to any server.
                  </span>
                </div>
              </div>
            </div>

            {/* Sample File Link */}
            <div className="text-center">
              <a 
                href="/sample_connections.csv" 
                download
                className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
              >
                Don't have a file? Download a sample CSV to try it out
              </a>
            </div>
          </div>
        )}

        {/* Processing View */}
        {viewState === 'processing' && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
            <div className="flex flex-col items-center space-y-4">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
              <div className="space-y-2">
                <p className="text-xl font-semibold text-gray-900">
                  Analyzing your connections...
                </p>
                {connectionCount > 0 && (
                  <p className="text-gray-600">
                    Found {connectionCount} connections
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Results View */}
        {viewState === 'results' && result && (
          <div className="space-y-6">
            <ResultCard
              winner={result.winner}
              explanation={result.explanation}
              topFive={result.topFive}
              totalConnections={result.totalConnections}
            />
            
            <div className="text-center">
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
              >
                Analyze Another File
              </button>
            </div>
          </div>
        )}

        {/* Error View */}
        {viewState === 'error' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-red-200">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h3>
                <p className="text-gray-600 mb-4">{error}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <p className="text-sm font-semibold text-gray-900 mb-2">Common issues:</p>
                <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                  <li>Make sure your file is a valid CSV or XLSX file</li>
                  <li>Check that your file has a name column (or First Name + Last Name)</li>
                  <li>Verify the file isn't corrupted or empty</li>
                </ul>
              </div>

              <button
                onClick={handleReset}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-4xl mx-auto px-4 py-8 text-center text-sm text-gray-500">
        <p>Built with Next.js • All processing happens in your browser</p>
      </div>
    </div>
  );
}
