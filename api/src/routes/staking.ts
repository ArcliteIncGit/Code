import { Hono } from 'hono';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { stakingRecords, wallets } from '../db/schema.js';

const stakingRoutes = new Hono();

stakingRoutes.get('/positions', async (c) => {
  const pubkey = c.get('walletPubkey');
  const [wallet] = await db.select().from(wallets).where(eq(wallets.pubkey, pubkey)).limit(1);
  if (!wallet) return c.json({ positions: [] });

  const positions = await db.select().from(stakingRecords).where(eq(stakingRecords.walletId, wallet.id));
  return c.json({ positions });
});

const stakeSchema = z.object({
  amountLamports: z.string(),
  validator: z.string(),
  stakeAccount: z.string(),
});

stakingRoutes.post('/stake', async (c) => {
  const pubkey = c.get('walletPubkey');
  const body = stakeSchema.parse(await c.req.json());

  const [wallet] = await db.select().from(wallets).where(eq(wallets.pubkey, pubkey)).limit(1);
  if (!wallet) return c.json({ error: 'Wallet not found' }, 404);

  const [record] = await db.insert(stakingRecords).values({
    walletId: wallet.id,
    stakeAccount: body.stakeAccount,
    amountLamports: body.amountLamports,
    validator: body.validator,
  }).returning();

  return c.json({ staking: record }, 201);
});

export default stakingRoutes;
