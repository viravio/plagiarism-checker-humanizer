'use client';

import { useState } from 'react';
import { FileText } from 'lucide-react';
import { AnalysisResult } from '@/types/analysis';
import InputSection from './InputSection';
import AnalysisResults from './AnalysisResults';
import HumanizedText from './HumanizedText';

type TabType = 'input' | 'analysis' | 'humanized';

export default function ContentAnalyzer() {
  const [text, setText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [humanizing, setHumanizing] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [humanizedText, setHumanizedText] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('input');
  const [error, setError] = useState('');

  const analyzeContent = async () => {
    if (!text.trim()) return;

    setAnalyzing(true);
    setError('');
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze content');
      }

      setResults(data);
      setActiveTab('analysis');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while analyzing');
      console.error('Error analyzing content:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const humanizeContent = async () => {
    if (!text.trim()) return;

    setHumanizing(true);
    setError('');
    
    try {
      const response = await fetch('/api/humanize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to humanize content');
      }

      setHumanizedText(data.humanizedText);
      setActiveTab('humanized');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while humanizing');
      console.error('Error humanizing content:', err);
    } finally {
      setHumanizing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <FileText className="w-16 h-16 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Plagiarism Checker & AI Humanizer
          </h1>
          <p className="text-lg text-gray-600">
            Detect plagiarism, identify AI-generated content, and humanize text with advanced analysis
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="bg-white rounded-t-2xl shadow-lg">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('input')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'input'
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              Input
            </button>
            <button
              onClick={() => setActiveTab('analysis')}
              disabled={!results}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'analysis'
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : results
                  ? 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  : 'text-gray-400 cursor-not-allowed'
              }`}
            >
              Analysis Results
            </button>
            <button
              onClick={() => setActiveTab('humanized')}
              disabled={!humanizedText}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'humanized'
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : humanizedText
                  ? 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  : 'text-gray-400 cursor-not-allowed'
              }`}
            >
              Humanized Text
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-b-2xl shadow-lg p-8">
          {activeTab === 'input' && (
            <InputSection
              text={text}
              setText={setText}
              analyzing={analyzing}
              humanizing={humanizing}
              analyzeContent={analyzeContent}
              humanizeContent={humanizeContent}
            />
          )}

          {activeTab === 'analysis' && results && (
            <AnalysisResults results={results} />
          )}

          {activeTab === 'humanized' && humanizedText && (
            <HumanizedText humanizedText={humanizedText} />
          )}
        </div>

        {/* How It Works Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                1
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Paste Your Text</h3>
              <p className="text-gray-600 text-sm">
                Enter or paste the text you want to analyze or humanize into the input field.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                2
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Choose Action</h3>
              <p className="text-gray-600 text-sm">
                Select &quot;Analyze Content&quot; for detailed analysis or &quot;Humanize Text&quot; to make it more natural.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                3
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Get Results</h3>
              <p className="text-gray-600 text-sm">
                View comprehensive analysis results or your humanized text instantly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
