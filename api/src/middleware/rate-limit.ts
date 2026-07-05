import { Context, Next } from 'hono';
import { AppError, ErrorCode } from '../lib/errors.js';

const TIER_LIMITS: Record<string, number> = {
  free: 2,
  bronze: 10,
  silver: 30,
  gold: 100,
  diamond: Infinity,
};

interface RateEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateEntry>();

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (now > entry.resetAt) store.delete(key);
  }
}, 300_000);

export async function rateLimitMiddleware(c: Context, next: Next) {
  const pubkey = c.get('walletPubkey') as string | undefined;
  if (!pubkey) return next();

  const tier = (c.get('tier') as string) || 'free';
  const limit = TIER_LIMITS[tier] ?? TIER_LIMITS.free;
  if (limit === Infinity) return next();

  const now = Date.now();
  const key = `${pubkey}:${c.req.path}`;
  let entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + 60_000 };
    store.set(key, entry);
  }

  entry.count++;

  c.header('X-RateLimit-Limit', String(limit));
  c.header('X-RateLimit-Remaining', String(Math.max(0, limit - entry.count)));
  c.header('X-RateLimit-Reset', String(Math.ceil(entry.resetAt / 1000)));

  if (entry.count > limit) {
    throw new AppError(ErrorCode.RATE_LIMITED, 'Rate limit exceeded', 429);
  }

  await next();
}
