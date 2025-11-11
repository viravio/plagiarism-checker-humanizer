export interface DetailedAnalysis {
  wordCount: number;
  sentenceCount: number;
  paragraphCount: number;
  avgWordsPerSentence: number;
  readabilityLevel: string;
  tone: string;
  writingStyle: string;
  vocabularyComplexity: string;
  sentenceVariety: string;
  keyTopics: string[];
  strengths: string[];
  weaknesses: string[];
  grammarIssues: number;
  uniquePhrases: number;
  repetitivePatterns: string[];
}

export interface AnalysisResult {
  plagiarismRisk: 'low' | 'medium' | 'high';
  plagiarismScore: number;
  plagiarismIndicators: string[];
  aiProbability: 'low' | 'medium' | 'high';
  aiScore: number;
  aiIndicators: string[];
  contentType: string;
  overallAssessment: string;
  recommendations: string[];
  detailedAnalysis: DetailedAnalysis;
}
