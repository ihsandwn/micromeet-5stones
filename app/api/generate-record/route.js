import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { conversation } = await request.json();

    if (!conversation || conversation.trim().length === 0) {
      return NextResponse.json(
        { error: 'Conversation text is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured. Please set OPENAI_API_KEY in environment variables.' },
        { status: 500 }
      );
    }

    const systemPrompt = 'You are a medical documentation assistant. Generate clear, structured medical records from doctor-patient conversations.';
    
    const userPrompt = `Based on the following doctor-patient conversation, generate a structured medical record.

Conversation:
${conversation}

Please provide a medical record in the following format:

CHIEF COMPLAINT:
[Main reason for visit]

SYMPTOMS:
[List of symptoms mentioned]

ASSESSMENT:
[Clinical assessment/diagnosis]

PLAN:
[Treatment plan and recommendations]

Keep it concise and professional.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OpenAI API error:', errorData);
      
      return NextResponse.json(
        { error: errorData.error?.message || 'Failed to generate medical record' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const recordText = data.choices[0].message.content;

    return NextResponse.json({ record: recordText });

  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error occurred' },
      { status: 500 }
    );
  }
}