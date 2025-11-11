'use client';

import { User, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface HumanizedTextProps {
  humanizedText: string;
}

export default function HumanizedText({ humanizedText }: HumanizedTextProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(humanizedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <User className="w-6 h-6 text-purple-600" />
          <h3 className="text-xl font-bold text-gray-800">Humanized Text</h3>
        </div>
        
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy to Clipboard
            </>
          )}
        </button>
      </div>
      
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {humanizedText}
        </p>
      </div>
    </div>
  );
}
