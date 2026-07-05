import { Hono } from 'hono';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { mcpTools } from '../db/schema.js';
import { getQuote, buildSwapTx } from '../services/jupiter.js';
import { AppError, ErrorCode } from '../lib/errors.js';

const toolsRoutes = new Hono();

toolsRoutes.get('/', async (c) => {
  const tools = await db.select().from(mcpTools).where(eq(mcpTools.enabled, true));
  return c.json({ tools });
});

const callSchema = z.object({
  tool: z.string(),
  params: z.record(z.unknown()),
});

toolsRoutes.post('/call', async (c) => {
  const body = callSchema.parse(await c.req.json());
  const pubkey = c.get('walletPubkey');

  const [tool] = await db.select().from(mcpTools).where(eq(mcpTools.name, body.tool)).limit(1);
  if (!tool || !tool.enabled) {
    throw new AppError(ErrorCode.NOT_FOUND, `Tool '${body.tool}' not found`, 404);
  }

  switch (body.tool) {
    case 'swap_tokens': {
      const { inputMint, outputMint, amount } = body.params as { inputMint: string; outputMint: string; amount: number };
      const quote = await getQuote({ inputMint, outputMint, amount });
      const swap = await buildSwapTx(quote, pubkey);
      return c.json({ result: swap });
    }
    case 'get_token_price': {
      const { mint } = body.params as { mint: string };
      const res = await fetch(`https://price.jup.ag/v6/price?ids=${mint}`);
      const data = await res.json();
      return c.json({ result: data });
    }
    default:
      return c.json({ result: { message: `Tool '${body.tool}' executed`, params: body.params } });
  }
});

export default toolsRoutes;
