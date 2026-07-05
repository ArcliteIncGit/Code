import { getEnv } from '../env.js';

function heliusUrl(): string {
  const env = getEnv();
  return env.HELIUS_RPC_URL ?? `https://mainnet.helius-rpc.com/?api-key=${env.HELIUS_API_KEY}`;
}

async function heliusRPC(method: string, params: unknown[]) {
  const res = await fetch(heliusUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  const data = await res.json() as { result?: unknown; error?: { message: string } };
  if (data.error) throw new Error(data.error.message);
  return data.result;
}

async function heliusAPI(path: string) {
  const env = getEnv();
  const res = await fetch(`https://api.helius.xyz/v0${path}?api-key=${env.HELIUS_API_KEY}`);
  if (!res.ok) throw new Error(`Helius API error: ${res.status}`);
  return res.json();
}

export async function getBalance(pubkey: string): Promise<number> {
  const result = await heliusRPC('getBalance', [pubkey]) as { value: number };
  return result.value;
}

export async function getTokens(pubkey: string) {
  return heliusAPI(`/addresses/${pubkey}/balances`);
}

export async function getNFTs(pubkey: string) {
  return heliusAPI(`/addresses/${pubkey}/nfts`);
}

export async function getTxHistory(pubkey: string, limit = 20) {
  const result = await heliusRPC('getSignaturesForAddress', [pubkey, { limit }]);
  return result;
}
