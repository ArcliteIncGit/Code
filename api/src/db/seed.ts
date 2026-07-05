import { db } from './index.js';
import { mcpTools } from './schema.js';

const tools = [
  {
    name: 'swap_tokens',
    description: 'Swap tokens on Solana via Jupiter aggregator',
    category: 'defi',
    inputSchema: { type: 'object', properties: { inputMint: { type: 'string' }, outputMint: { type: 'string' }, amount: { type: 'number' } }, required: ['inputMint', 'outputMint', 'amount'] },
    endpoint: '/v1/tools/swap',
  },
  {
    name: 'get_token_price',
    description: 'Get current token price from Jupiter Price API',
    category: 'data',
    inputSchema: { type: 'object', properties: { mint: { type: 'string' } }, required: ['mint'] },
    endpoint: '/v1/tools/price',
  },
  {
    name: 'transfer_sol',
    description: 'Transfer SOL to another wallet',
    category: 'wallet',
    inputSchema: { type: 'object', properties: { to: { type: 'string' }, amount: { type: 'number' } }, required: ['to', 'amount'] },
    endpoint: '/v1/tools/transfer',
  },
  {
    name: 'get_nft_metadata',
    description: 'Fetch NFT metadata by mint address',
    category: 'nft',
    inputSchema: { type: 'object', properties: { mint: { type: 'string' } }, required: ['mint'] },
    endpoint: '/v1/tools/nft-metadata',
  },
  {
    name: 'stake_sol',
    description: 'Stake SOL with a validator',
    category: 'staking',
    inputSchema: { type: 'object', properties: { amount: { type: 'number' }, validator: { type: 'string' } }, required: ['amount'] },
    endpoint: '/v1/tools/stake',
  },
];

async function seed() {
  console.log('🌱 Seeding MCP tools...');
  for (const tool of tools) {
    await db.insert(mcpTools).values(tool).onConflictDoNothing({ target: mcpTools.name });
  }
  console.log('✅ Seed complete');
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
