'use client';

import { AnalysisResult } from '@/types/analysis';
import { FileText, AlertCircle, Bot, Info, CheckCircle, AlertTriangle } from 'lucide-react';

interface AnalysisResultsProps {
  results: AnalysisResult;
}

function getRiskColor(risk: 'low' | 'medium' | 'high'): string {
  switch (risk) {
    case 'low':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'high':
      return 'bg-red-100 text-red-800 border-red-300';
  }
}

function getScoreColor(score: number): string {
  if (score < 30) return 'bg-green-500';
  if (score < 70) return 'bg-yellow-500';
  return 'bg-red-500';
}

export default function AnalysisResults({ results }: AnalysisResultsProps) {
  const { detailedAnalysis } = results;

  return (
    <div className="space-y-6">
      {/* Detailed Analysis Section */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-6">
          <FileText className="w-6 h-6 text-indigo-600" />
          <h3 className="text-xl font-bold text-gray-800">Detailed Analysis</h3>
        </div>

        {/* Basic Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Word Count</p>
            <p className="text-2xl font-bold text-blue-600">{detailedAnalysis.wordCount}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Sentences</p>
            <p className="text-2xl font-bold text-purple-600">{detailedAnalysis.sentenceCount}</p>
          </div>
          <div className="bg-indigo-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Paragraphs</p>
            <p className="text-2xl font-bold text-indigo-600">{detailedAnalysis.paragraphCount}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Avg Words/Sentence</p>
            <p className="text-2xl font-bold text-green-600">{detailedAnalysis.avgWordsPerSentence.toFixed(1)}</p>
          </div>
        </div>

        {/* Quality Attributes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Readability Level</p>
            <p className="text-lg font-semibold text-gray-800 capitalize">{detailedAnalysis.readabilityLevel}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Tone</p>
            <p className="text-lg font-semibold text-gray-800 capitalize">{detailedAnalysis.tone}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Vocabulary Complexity</p>
            <p className="text-lg font-semibold text-gray-800 capitalize">{detailedAnalysis.vocabularyComplexity}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Sentence Variety</p>
            <p className="text-lg font-semibold text-gray-800 capitalize">{detailedAnalysis.sentenceVariety}</p>
          </div>
        </div>

        {/* Writing Style */}
        <div className="bg-indigo-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 mb-2">Writing Style</p>
          <p className="text-gray-800">{detailedAnalysis.writingStyle}</p>
        </div>

        {/* Key Topics */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-2">Key Topics</p>
          <div className="flex flex-wrap gap-2">
            {detailedAnalysis.keyTopics.map((topic, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Quality Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-amber-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Grammar Issues</p>
            <p className="text-2xl font-bold text-amber-600">{detailedAnalysis.grammarIssues}</p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Unique Phrases</p>
            <p className="text-2xl font-bold text-emerald-600">{detailedAnalysis.uniquePhrases}</p>
          </div>
        </div>

        {/* Strengths */}
        {detailedAnalysis.strengths.length > 0 && (
          <div className="bg-green-50 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="font-semibold text-green-800">Strengths</p>
            </div>
            <ul className="space-y-1">
              {detailedAnalysis.strengths.map((strength, index) => (
                <li key={index} className="text-green-700 flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Weaknesses */}
        {detailedAnalysis.weaknesses.length > 0 && (
          <div className="bg-amber-50 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <p className="font-semibold text-amber-800">Areas for Improvement</p>
            </div>
            <ul className="space-y-1">
              {detailedAnalysis.weaknesses.map((weakness, index) => (
                <li key={index} className="text-amber-700 flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Repetitive Patterns */}
        {detailedAnalysis.repetitivePatterns.length > 0 && (
          <div className="bg-red-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <p className="font-semibold text-red-800">Repetitive Patterns</p>
            </div>
            <ul className="space-y-1">
              {detailedAnalysis.repetitivePatterns.map((pattern, index) => (
                <li key={index} className="text-red-700 flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>{pattern}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Plagiarism Analysis Card */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-6 h-6 text-red-600" />
          <h3 className="text-xl font-bold text-gray-800">Plagiarism Analysis</h3>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 font-medium">Risk Level</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getRiskColor(results.plagiarismRisk)}`}>
              {results.plagiarismRisk.toUpperCase()}
            </span>
          </div>
          
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 font-medium">Plagiarism Score</span>
            <span className="text-gray-800 font-bold">{results.plagiarismScore}%</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full ${getScoreColor(results.plagiarismScore)}`}
              style={{ width: `${results.plagiarismScore}%` }}
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">Indicators:</p>
          <ul className="space-y-1">
            {results.plagiarismIndicators.map((indicator, index) => (
              <li key={index} className="text-gray-600 flex items-start gap-2">
                <span className="text-gray-400 mt-1">•</span>
                <span>{indicator}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* AI Detection Card */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <Bot className="w-6 h-6 text-purple-600" />
          <h3 className="text-xl font-bold text-gray-800">AI Detection</h3>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 font-medium">AI Probability</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getRiskColor(results.aiProbability)}`}>
              {results.aiProbability.toUpperCase()}
            </span>
          </div>
          
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 font-medium">AI Score</span>
            <span className="text-gray-800 font-bold">{results.aiScore}%</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full ${getScoreColor(results.aiScore)}`}
              style={{ width: `${results.aiScore}%` }}
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">Indicators:</p>
          <ul className="space-y-1">
            {results.aiIndicators.map((indicator, index) => (
              <li key={index} className="text-gray-600 flex items-start gap-2">
                <span className="text-gray-400 mt-1">•</span>
                <span>{indicator}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <p className="text-sm font-semibold text-purple-700 mb-1">Content Type</p>
          <p className="text-purple-900 font-medium capitalize">{results.contentType}</p>
        </div>
      </div>

      {/* Overall Assessment */}
      <div className="bg-blue-50 rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-bold text-gray-800">Overall Assessment</h3>
        </div>
        <p className="text-gray-700 leading-relaxed">{results.overallAssessment}</p>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recommendations</h3>
        <ol className="space-y-3">
          {results.recommendations.map((recommendation, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </span>
              <span className="text-gray-700 pt-0.5">{recommendation}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
