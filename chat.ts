/**
 * COSMORA — AI Chat Integration
 *
 * Server-side module that sends messages to either the Gemini API or an
 * OpenAI-compatible API, with streaming support.
 */

import type { BirthChart, YogaResult } from '@/types/astro';
import type { CurrentDashaContext } from '@/types/chat';
import { buildSystemPrompt } from './prompt';
import { buildChartContext } from './context';

export type ChartContextInput = {
  birthChart?: (BirthChart & { yogas?: YogaResult[] }) | null;
  currentDasha?: CurrentDashaContext | null;
};

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ChatOptions {
  /** Analysis mode (career, wealth, marriage, business, life, general) */
  analysisMode?: string;
  /** Output language ('en' | 'hi' | 'mr' | 'gu') */
  language?: string;
  /** Max tokens for the response */
  maxTokens?: number;
  /** Temperature (0-2) */
  temperature?: number;
  /** Enable streaming */
  stream?: boolean;
}

interface AIChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// ─── Provider Detection ───────────────────────────────────────────────────────

type Provider = 'gemini' | 'openai';

function detectProvider(): Provider {
  if (process.env.GEMINI_API_KEY) return 'gemini';
  if (process.env.OPENAI_API_KEY) return 'openai';
  throw new Error(
    'No AI API key configured. Set GEMINI_API_KEY or OPENAI_API_KEY in your environment.'
  );
}

// ─── Gemini API ───────────────────────────────────────────────────────────────

async function callGemini(
  systemPrompt: string,
  messages: AIChatMessage[],
  options: ChatOptions
): Promise<ReadableStream<Uint8Array>> {
  const apiKey = process.env.GEMINI_API_KEY!;
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

  // Convert messages to Gemini format
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const body = {
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents,
    generationConfig: {
      maxOutputTokens: options.maxTokens ?? 4096,
      temperature: options.temperature ?? 0.7,
    },
  };

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    if (response.status === 429) {
      throw new AIRateLimitError('Gemini API rate limit exceeded. Please try again shortly.');
    }
    if (response.status === 401 || response.status === 403) {
      throw new AIAuthError('Gemini API authentication failed. Check your GEMINI_API_KEY.');
    }
    throw new AIError(`Gemini API error (${response.status}): ${errorText}`);
  }

  // Transform the SSE stream into a plain text stream
  return transformGeminiStream(response.body!);
}

function transformGeminiStream(raw: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';

  return new ReadableStream({
    async start(controller) {
      const reader = raw.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const jsonStr = line.slice(6).trim();
              if (jsonStr === '[DONE]') continue;
              try {
                const parsed = JSON.parse(jsonStr);
                const text =
                  parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) {
                  controller.enqueue(encoder.encode(text));
                }
              } catch {
                // skip malformed JSON chunks
              }
            }
          }
        }
      } finally {
        controller.close();
        reader.releaseLock();
      }
    },
  });
}

// ─── OpenAI-compatible API ────────────────────────────────────────────────────

async function callOpenAI(
  systemPrompt: string,
  messages: AIChatMessage[],
  options: ChatOptions
): Promise<ReadableStream<Uint8Array>> {
  const apiKey = process.env.OPENAI_API_KEY!;
  const baseUrl = process.env.OPENAI_BASE_URL ?? 'https://api.openai.com/v1';
  const model = process.env.OPENAI_MODEL ?? 'gpt-4o';

  const apiMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: apiMessages,
      max_tokens: options.maxTokens ?? 4096,
      temperature: options.temperature ?? 0.7,
      stream: true,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    if (response.status === 429) {
      throw new AIRateLimitError('OpenAI API rate limit exceeded. Please try again shortly.');
    }
    if (response.status === 401 || response.status === 403) {
      throw new AIAuthError('OpenAI API authentication failed. Check your OPENAI_API_KEY.');
    }
    throw new AIError(`OpenAI API error (${response.status}): ${errorText}`);
  }

  return transformOpenAIStream(response.body!);
}

function transformOpenAIStream(raw: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';

  return new ReadableStream({
    async start(controller) {
      const reader = raw.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const jsonStr = line.slice(6).trim();
              if (jsonStr === '[DONE]') continue;
              try {
                const parsed = JSON.parse(jsonStr);
                const text = parsed?.choices?.[0]?.delta?.content;
                if (text) {
                  controller.enqueue(encoder.encode(text));
                }
              } catch {
                // skip malformed JSON chunks
              }
            }
          }
        }
      } finally {
        controller.close();
        reader.releaseLock();
      }
    },
  });
}

// ─── Error Classes ────────────────────────────────────────────────────────────

export class AIError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AIError';
  }
}

export class AIRateLimitError extends AIError {
  constructor(message: string) {
    super(message);
    this.name = 'AIRateLimitError';
  }
}

export class AIAuthError extends AIError {
  constructor(message: string) {
    super(message);
    this.name = 'AIAuthError';
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Send chat messages to the configured AI provider and return a streaming
 * response. This function is **server-side only**.
 *
 * @param messages  Conversation history (user + assistant turns)
 * @param chartContext  Optional birth chart & dasha data (from the astro engine)
 * @param options  Analysis mode, temperature, max tokens, etc.
 * @returns A ReadableStream of UTF-8 text chunks
 */
export async function sendChatMessage(
  messages: AIChatMessage[],
  chartContext?: ChartContextInput,
  options: ChatOptions = {}
): Promise<ReadableStream<Uint8Array>> {
  // Build the chart context string
  const chartCtxStr = chartContext?.birthChart
    ? buildChartContext(chartContext.birthChart, chartContext.currentDasha)
    : undefined;

  // Build the full system prompt
  const systemPrompt = buildSystemPrompt(
    chartCtxStr,
    options.analysisMode,
    options.language
  );

  // Dispatch to the appropriate provider
  const provider = detectProvider();

  if (provider === 'gemini') {
    return callGemini(systemPrompt, messages, options);
  } else {
    return callOpenAI(systemPrompt, messages, options);
  }
}

/**
 * Non-streaming convenience wrapper — returns the full response as a string.
 */
export async function sendChatMessageSync(
  messages: AIChatMessage[],
  chartContext?: ChartContextInput,
  options: ChatOptions = {}
): Promise<string> {
  const stream = await sendChatMessage(messages, chartContext, options);
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let result = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    result += decoder.decode(value, { stream: true });
  }

  return result;
}
