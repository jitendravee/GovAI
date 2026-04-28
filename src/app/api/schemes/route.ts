import { NextRequest, NextResponse } from 'next/server';
import { OPENROUTER_API_URL, OPENROUTER_MODEL, SCHEME_SUGGESTION_PROMPT } from '@/lib/prompts';
import { UserProfile } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not set. Check your .env.local file.' },
        { status: 500 }
      );
    }

    const { userProfile } = await req.json() as { userProfile: UserProfile };

    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001',
        'X-Title': 'GovAI',
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [{ role: 'user', content: SCHEME_SUGGESTION_PROMPT(userProfile) }],
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: err.error?.message || `OpenRouter error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '[]';

    let schemes;
    try {
      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      schemes = JSON.parse(cleaned);
    } catch {
      schemes = [];
    }

    return NextResponse.json({ schemes });
  } catch (err) {
    console.error('Schemes API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}