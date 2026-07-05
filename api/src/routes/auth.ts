import { Hono } from 'hono';
import { z } from 'zod';
import { randomBytes } from 'crypto';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { wallets, walletSessions } from '../db/schema.js';
import { verifyEd25519Signature } from '../lib/crypto.js';
import { signJWT } from '../lib/jwt.js';
import { AppError, ErrorCode } from '../lib/errors.js';

const authRoutes = new Hono();

authRoutes.get('/challenge', async (c) => {
  const nonce = randomBytes(32).toString('hex');
  const message = `ArcLite Authentication\n\nSign this message to verify wallet ownership.\n\nNonce: ${nonce}\nTimestamp: ${new Date().toISOString()}`;
  const expiresAt = new Date(Date.now() + 5 * 60_000);

  await db.insert(walletSessions).values({
    nonce,
    message,
    expiresAt,
  });

  return c.json({ nonce, message });
});

const verifySchema = z.object({
  pubkey: z.string().min(32).max(44),
  signature: z.string().min(64),
  nonce: z.string().min(64).max(64),
});

authRoutes.post('/verify', async (c) => {
  const body = verifySchema.parse(await c.req.json());

  const [session] = await db
    .select()
    .from(walletSessions)
    .where(eq(walletSessions.nonce, body.nonce))
    .limit(1);

  if (!session) throw new AppError(ErrorCode.EXPIRED_NONCE, 'Invalid nonce', 400);
  if (session.verified) throw new AppError(ErrorCode.EXPIRED_NONCE, 'Nonce already used', 400);
  if (new Date() > session.expiresAt) throw new AppError(ErrorCode.EXPIRED_NONCE, 'Nonce expired', 400);

  const valid = verifyEd25519Signature(session.message, body.signature, body.pubkey);
  if (!valid) throw new AppError(ErrorCode.INVALID_SIGNATURE, 'Invalid signature', 401);

  let [wallet] = await db.select().from(wallets).where(eq(wallets.pubkey, body.pubkey)).limit(1);
  if (!wallet) {
    [wallet] = await db.insert(wallets).values({ pubkey: body.pubkey }).returning();
  }

  await db.update(walletSessions).set({ verified: true, walletId: wallet.id }).where(eq(walletSessions.id, session.id));

  const token = await signJWT(body.pubkey, wallet.tier);
  return c.json({ token, pubkey: body.pubkey, tier: wallet.tier, expiresIn: 900 });
});

export default authRoutes;
