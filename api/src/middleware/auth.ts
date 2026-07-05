import { Context, Next } from 'hono';
import { verifyJWT, JWTPayload } from '../lib/jwt.js';
import { AppError, ErrorCode } from '../lib/errors.js';

declare module 'hono' {
  interface ContextVariableMap {
    jwtPayload: JWTPayload;
    walletPubkey: string;
    tier: string;
  }
}

export async function authMiddleware(c: Context, next: Next) {
  const header = c.req.header('Authorization');
  if (!header?.startsWith('Bearer ')) {
    throw new AppError(ErrorCode.UNAUTHORIZED, 'Missing or invalid Authorization header', 401);
  }

  const token = header.slice(7);
  try {
    const payload = await verifyJWT(token);
    c.set('jwtPayload', payload);
    c.set('walletPubkey', payload.sub);
    c.set('tier', payload.tier);
  } catch {
    throw new AppError(ErrorCode.UNAUTHORIZED, 'Invalid or expired token', 401);
  }

  await next();
}
