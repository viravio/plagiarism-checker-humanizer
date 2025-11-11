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

    const prompt = `Rewrite the following text to make it sound more natural, human, and conversational while maintaining the core meaning and information. Add natural variations in sentence structure, casual transitions, and a more personal tone. Avoid overly formal or robotic language.

Text to humanize:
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
    const humanizedText = message.content[0].type === 'text' 
      ? message.content[0].text 
      : '';

    return NextResponse.json({ humanizedText });
  } catch (error) {
    console.error('Error humanizing content:', error);
    
    return NextResponse.json(
      { error: 'Failed to humanize content' },
      { status: 500 }
    );
  }
}
