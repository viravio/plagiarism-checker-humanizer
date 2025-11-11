'use client';

import { Search, Sparkles, Loader2 } from 'lucide-react';

interface InputSectionProps {
  text: string;
  setText: (text: string) => void;
  analyzing: boolean;
  humanizing: boolean;
  analyzeContent: () => void;
  humanizeContent: () => void;
}

export default function InputSection({
  text,
  setText,
  analyzing,
  humanizing,
  analyzeContent,
  humanizeContent,
}: InputSectionProps) {
  const wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length;
  const charCount = text.length;
  const isDisabled = !text.trim() || analyzing || humanizing;

  return (
    <div className="space-y-4">
      <div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here for analysis or humanization..."
          className="w-full h-64 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-gray-700"
          disabled={analyzing || humanizing}
        />
      </div>
      
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          <span className="font-medium">{wordCount}</span> words • {' '}
          <span className="font-medium">{charCount}</span> characters
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={analyzeContent}
            disabled={isDisabled}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Analyze Content
              </>
            )}
          </button>
          
          <button
            onClick={humanizeContent}
            disabled={isDisabled}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {humanizing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Humanizing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Humanize Text
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
