import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { secureHeaders } from 'hono/secure-headers';
import { getEnv } from './env.js';
import { corsMiddleware } from './middleware/cors.js';
import { authMiddleware } from './middleware/auth.js';
import { rateLimitMiddleware } from './middleware/rate-limit.js';
import { AppError } from './lib/errors.js';
import authRoutes from './routes/auth.js';
import chatRoutes from './routes/chat.js';
import walletRoutes from './routes/wallet.js';
import toolsRoutes from './routes/tools.js';
import stakingRoutes from './routes/staking.js';
import userRoutes from './routes/user.js';

const app = new Hono();

// Global middleware
app.use(
  '*',
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'none'"],
      frameAncestors: ["'none'"],
    },
    referrerPolicy: 'no-referrer',
    crossOriginResourcePolicy: 'same-origin',
    xFrameOptions: 'DENY',
    xContentTypeOptions: 'nosniff',
  })
);
app.use('*', corsMiddleware());

// Error handler
app.onError((err, c) => {
  if (err instanceof AppError) {
    return c.json(err.toJSON(), err.status as any);
  }
  if (err.name === 'ZodError') {
    return c.json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid request', details: err } }, 400);
  }
  console.error('Unhandled error:', err);
  return c.json({ error: { code: 'INTERNAL_ERROR', message: 'Internal server error' } }, 500);
});

// Health check
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }));
app.get('/v1/status', (c) => {
  const env = getEnv();

  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: {
      database: Boolean(env.DATABASE_URL),
      redis: Boolean(env.REDIS_URL),
      helius: Boolean(env.HELIUS_API_KEY),
      inference: Boolean(env.INFERENCE_API_URL),
    },
  });
});

// Public routes
app.route('/v1/auth', authRoutes);

// Protected routes - auth middleware applied per group
const protectedRoutes = new Hono();
protectedRoutes.use('*', authMiddleware);
protectedRoutes.use('*', rateLimitMiddleware);
protectedRoutes.route('/chat', chatRoutes);
protectedRoutes.route('/wallet', walletRoutes);
protectedRoutes.route('/tools', toolsRoutes);
protectedRoutes.route('/staking', stakingRoutes);
protectedRoutes.route('/user', userRoutes);
app.route('/v1', protectedRoutes);

const env = getEnv();
serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`🚀 ArcLite API running on http://localhost:${info.port}`);
});

export default app;
