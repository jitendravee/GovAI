import { NextRequest } from 'next/server';
import {
  OPENROUTER_API_URL,
  POLLINATIONS_API_URL,
  OPENROUTER_MODEL,
  OPENROUTER_FALLBACK_MODELS,
  buildSystemPrompt,
  buildStructuredFallbackResponse,
} from '@/lib/prompts';
import { UserProfile } from '@/types';

export const dynamic = 'force-dynamic';

const SSE_HEADERS: Record<string, string> = {
  'Content-Type': 'text/event-stream; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
  Connection: 'keep-alive',
  'X-Accel-Buffering': 'no',
  'Content-Encoding': 'none',
};

function createSSEStreamFromText(text: string, modelName: string): ReadableStream {
  const encoder = new TextEncoder();
  // Split into natural small word tokens for smooth real-time typing
  const tokens = text.match(/\S+\s*/g) || [text];

  return new ReadableStream({
    async start(controller) {
      let i = 0;
      while (i < tokens.length) {
        // Group 1-2 words per SSE event
        const chunkText = tokens.slice(i, i + 2).join('');
        i += 2;
        const payload = JSON.stringify({
          model: modelName,
          choices: [{ delta: { content: chunkText } }],
        });
        controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
        await new Promise((r) => setTimeout(r, 18));
      }
      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    },
  });
}

function createPollinationsProxyStream(
  upstreamBody: ReadableStream<Uint8Array>,
  fallbackQuery: string,
  userProfile?: UserProfile,
  schemeContext?: { schemeName: string }
): ReadableStream {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  return new ReadableStream({
    async start(controller) {
      const reader = upstreamBody.getReader();
      let buffer = '';
      let emittedContentChars = 0;

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data: ')) continue;
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') continue;

            try {
              const parsed = JSON.parse(dataStr);
              const contentDelta = parsed.choices?.[0]?.delta?.content;
              if (contentDelta) {
                emittedContentChars += contentDelta.length;
                const payload = JSON.stringify({
                  model: 'gpt-oss-20b',
                  choices: [{ delta: { content: contentDelta } }],
                });
                controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
              }
            } catch {
              // ignore malformed upstream line
            }
          }
        }
      } catch {
        // upstream stream interrupted
      }

      // If upstream closed without emitting content tokens, stream structured knowledge fallback
      if (emittedContentChars < 10) {
        const fallbackText = buildStructuredFallbackResponse(
          fallbackQuery,
          userProfile,
          schemeContext
        );
        const tokens = fallbackText.match(/\S+\s*/g) || [fallbackText];
        for (let i = 0; i < tokens.length; i += 2) {
          const chunkText = tokens.slice(i, i + 2).join('');
          const payload = JSON.stringify({
            model: 'govai-knowledge-engine',
            choices: [{ delta: { content: chunkText } }],
          });
          controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
          await new Promise((r) => setTimeout(r, 16));
        }
      }

      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    },
  });
}

export async function POST(req: NextRequest) {
  let lastUserMessage = '';
  let parsedProfile: UserProfile | undefined;
  let parsedSchemeContext: { schemeName: string } | undefined;

  try {
    const body = await req.json();
    const {
      messages = [],
      userProfile,
      schemeContext,
      model = 'auto',
      customApiKey,
    } = body;

    parsedProfile = userProfile as UserProfile | undefined;
    parsedSchemeContext = schemeContext;
    lastUserMessage =
      [...messages].reverse().find((m: { role: string }) => m.role === 'user')?.content || '';

    const systemPrompt = buildSystemPrompt(parsedProfile, parsedSchemeContext);
    const fullMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.slice(-10),
    ];

    const apiKey = (customApiKey || process.env.OPENROUTER_API_KEY || '').trim();

    // 1. Try OpenRouter if a valid key is configured and model !== 'openai-fast'
    if (apiKey && model !== 'openai-fast') {
      const candidateModels =
        model === 'auto'
          ? OPENROUTER_FALLBACK_MODELS
          : [model, ...OPENROUTER_FALLBACK_MODELS.filter((m) => m !== model)];

      for (const candidateModel of candidateModels) {
        try {
          const orRes = await fetch(OPENROUTER_API_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
              'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
              'X-Title': 'GovAI - Indian Government Schemes Assistant',
            },
            body: JSON.stringify({
              model: candidateModel || OPENROUTER_MODEL,
              messages: fullMessages,
              stream: true,
            }),
          });

          if (orRes.ok && orRes.body) {
            return new Response(orRes.body, {
              headers: {
                ...SSE_HEADERS,
                'X-GovAI-Model': candidateModel,
              },
            });
          }

          if (orRes.status === 401 || orRes.status === 402) {
            break;
          }
        } catch {
          // Continue to next model / fallback
        }
      }
    }

    // 2. Try Free Zero-Key Reasoning LLM with live SSE streaming
    try {
      const pollRes = await fetch(POLLINATIONS_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'openai',
          messages: fullMessages,
          stream: true,
        }),
      });

      if (pollRes.ok && pollRes.body) {
        const liveStream = createPollinationsProxyStream(
          pollRes.body,
          lastUserMessage,
          parsedProfile,
          parsedSchemeContext
        );
        return new Response(liveStream, {
          headers: {
            ...SSE_HEADERS,
            'X-GovAI-Model': 'gpt-oss-20b',
          },
        });
      }
    } catch {
      // Proceed to structured knowledge engine fallback
    }

    // 3. Built-in GovAI Verified Knowledge Engine Fallback
    const fallbackMarkdown = buildStructuredFallbackResponse(
      lastUserMessage,
      parsedProfile,
      parsedSchemeContext
    );
    const fallbackStream = createSSEStreamFromText(fallbackMarkdown, 'govai-knowledge-engine');
    return new Response(fallbackStream, {
      headers: {
        ...SSE_HEADERS,
        'X-GovAI-Model': 'govai-knowledge-engine',
      },
    });
  } catch (err) {
    console.error('Chat API error:', err);
    const emergencyText = buildStructuredFallbackResponse(
      lastUserMessage || 'Which schemes am I eligible for?',
      parsedProfile,
      parsedSchemeContext
    );
    const stream = createSSEStreamFromText(emergencyText, 'govai-knowledge-engine');
    return new Response(stream, {
      headers: SSE_HEADERS,
    });
  }
}
