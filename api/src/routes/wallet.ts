import { Hono } from 'hono';
import { getBalance, getTokens, getNFTs, getTxHistory } from '../services/solana.js';

const walletRoutes = new Hono();

walletRoutes.get('/balance', async (c) => {
  const pubkey = c.get('walletPubkey');
  const balance = await getBalance(pubkey);
  return c.json({ pubkey, lamports: balance, sol: balance / 1e9 });
});

walletRoutes.get('/tokens', async (c) => {
  const pubkey = c.get('walletPubkey');
  const tokens = await getTokens(pubkey);
  return c.json({ pubkey, tokens });
});

walletRoutes.get('/nfts', async (c) => {
  const pubkey = c.get('walletPubkey');
  const nfts = await getNFTs(pubkey);
  return c.json({ pubkey, nfts });
});

walletRoutes.get('/transactions', async (c) => {
  const pubkey = c.get('walletPubkey');
  const limit = Math.min(Number(c.req.query('limit') ?? 20), 100);
  const transactions = await getTxHistory(pubkey, limit);
  return c.json({ pubkey, transactions });
});

export default walletRoutes;
