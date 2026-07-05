import { cors } from 'hono/cors';
import { getEnv } from '../env.js';

export function corsMiddleware() {
  const origins = getEnv().CORS_ORIGINS.split(',').map((s) => s.trim());
  return cors({
    origin: origins,
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    exposeHeaders: ['X-RateLimit-Limit', 'X-RateLimit-Remaining', 'X-RateLimit-Reset'],
    maxAge: 86400,
    credentials: true,
  });
}
