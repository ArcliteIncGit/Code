import { Hono } from 'hono';
import { eq, desc } from 'drizzle-orm';
import { db } from '../db/index.js';
import { wallets, usageRecords, billingRecords } from '../db/schema.js';

const userRoutes = new Hono();

userRoutes.get('/profile', async (c) => {
  const pubkey = c.get('walletPubkey');
  const [wallet] = await db.select().from(wallets).where(eq(wallets.pubkey, pubkey)).limit(1);
  if (!wallet) return c.json({ error: 'Wallet not found' }, 404);

  return c.json({
    pubkey: wallet.pubkey,
    tier: wallet.tier,
    displayName: wallet.displayName,
    avatarUrl: wallet.avatarUrl,
    createdAt: wallet.createdAt,
  });
});

userRoutes.get('/usage', async (c) => {
  const pubkey = c.get('walletPubkey');
  const [wallet] = await db.select().from(wallets).where(eq(wallets.pubkey, pubkey)).limit(1);
  if (!wallet) return c.json({ error: 'Wallet not found' }, 404);

  const records = await db
    .select()
    .from(usageRecords)
    .where(eq(usageRecords.walletId, wallet.id))
    .orderBy(desc(usageRecords.createdAt))
    .limit(50);

  return c.json({ usage: records });
});

userRoutes.get('/billing', async (c) => {
  const pubkey = c.get('walletPubkey');
  const [wallet] = await db.select().from(wallets).where(eq(wallets.pubkey, pubkey)).limit(1);
  if (!wallet) return c.json({ error: 'Wallet not found' }, 404);

  const records = await db
    .select()
    .from(billingRecords)
    .where(eq(billingRecords.walletId, wallet.id))
    .orderBy(desc(billingRecords.createdAt))
    .limit(50);

  return c.json({ billing: records });
});

export default userRoutes;
