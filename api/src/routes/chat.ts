import { Hono } from 'hono';
import { streamSSE } from 'hono/streaming';
import { z } from 'zod';
import { streamInference } from '../services/inference.js';
import { AppError, ErrorCode } from '../lib/errors.js';

const chatRoutes = new Hono();

const TIER_MODELS: Record<string, string[]> = {
  free: ['mistral-7b'],
  bronze: ['mistral-7b', 'llama3-70b'],
  silver: ['mistral-7b', 'llama3-70b', 'deepseek-r2'],
  gold: ['mistral-7b', 'llama3-70b', 'deepseek-r2', 'qwen2.5-72b'],
  diamond: ['mistral-7b', 'llama3-70b', 'deepseek-r2', 'qwen2.5-72b'],
};

const chatSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['system', 'user', 'assistant']),
    content: z.string(),
  })).min(1),
  model_preference: z.string().optional(),
  temperature: z.number().min(0).max(2).optional(),
  max_tokens: z.number().min(1).max(8192).optional(),
});

chatRoutes.post('/completions', async (c) => {
  const body = chatSchema.parse(await c.req.json());
  const tier = c.get('tier') || 'free';
  const allowedModels = TIER_MODELS[tier] ?? TIER_MODELS.free;
  const model = body.model_preference && allowedModels.includes(body.model_preference)
    ? body.model_preference
    : allowedModels[0];

  if (body.model_preference && !allowedModels.includes(body.model_preference)) {
    throw new AppError(ErrorCode.INSUFFICIENT_TIER, `Model '${body.model_preference}' not available on ${tier} tier`, 403);
  }

  const stream = await streamInference({
    model,
    messages: body.messages,
    temperature: body.temperature,
    maxTokens: body.max_tokens,
    stream: true,
  });

  return streamSSE(c, async (sseStream) => {
    const reader = stream.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              await sseStream.writeSSE({ data: '[DONE]' });
              return;
            }
            await sseStream.writeSSE({ data });
          }
        }
      }
      await sseStream.writeSSE({ data: '[DONE]' });
    } finally {
      reader.releaseLock();
    }
  });
});

export default chatRoutes;
