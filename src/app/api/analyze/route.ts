import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text } = body;

    // Validate input
    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    if (text.length > 50000) {
      return NextResponse.json(
        { error: 'Text must be less than 50000 characters' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const prompt = `Analyze the following text and provide a comprehensive assessment. Return ONLY a valid JSON object with no preamble or markdown backticks:

{
  "plagiarismRisk": "low/medium/high",
  "plagiarismScore": <number 0-100>,
  "plagiarismIndicators": ["indicator1", "indicator2"],
  "aiProbability": "low/medium/high",
  "aiScore": <number 0-100>,
  "aiIndicators": ["indicator1", "indicator2"],
  "contentType": "human-written/ai-generated/mixed",
  "overallAssessment": "brief assessment",
  "recommendations": ["rec1", "rec2"],
  "detailedAnalysis": {
    "wordCount": <number>,
    "sentenceCount": <number>,
    "paragraphCount": <number>,
    "avgWordsPerSentence": <number>,
    "readabilityLevel": "elementary/middle-school/high-school/college/graduate",
    "tone": "formal/informal/neutral/technical/creative",
    "writingStyle": "descriptive analysis",
    "vocabularyComplexity": "simple/moderate/advanced",
    "sentenceVariety": "low/moderate/high",
    "keyTopics": ["topic1", "topic2"],
    "strengths": ["strength1", "strength2"],
    "weaknesses": ["weakness1", "weakness2"],
    "grammarIssues": <number>,
    "uniquePhrases": <number>,
    "repetitivePatterns": ["pattern1", "pattern2"] or []
  }
}

Text to analyze:
${text}`;

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // Extract text content from the response
    const responseText = message.content[0].type === 'text' 
      ? message.content[0].text 
      : '';

    // Clean and parse the JSON response
    let cleanedResponse = responseText.trim();
    
    // Remove markdown code blocks if present
    if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    }

    const analysisResult = JSON.parse(cleanedResponse);

    return NextResponse.json(analysisResult);
  } catch (error) {
    console.error('Error analyzing content:', error);
    
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Failed to parse analysis response' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to analyze content' },
      { status: 500 }
    );
  }
}
