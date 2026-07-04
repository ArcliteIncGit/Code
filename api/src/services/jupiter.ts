const JUPITER_API = 'https://quote-api.jup.ag/v6';

export interface QuoteParams {
  inputMint: string;
  outputMint: string;
  amount: number;
  slippageBps?: number;
}

export async function getQuote(params: QuoteParams) {
  const url = new URL(`${JUPITER_API}/quote`);
  url.searchParams.set('inputMint', params.inputMint);
  url.searchParams.set('outputMint', params.outputMint);
  url.searchParams.set('amount', String(params.amount));
  url.searchParams.set('slippageBps', String(params.slippageBps ?? 50));

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Jupiter quote error: ${res.status}`);
  return res.json();
}

export async function buildSwapTx(quoteResponse: unknown, userPubkey: string) {
  const res = await fetch(`${JUPITER_API}/swap`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      quoteResponse,
      userPublicKey: userPubkey,
      wrapAndUnwrapSol: true,
    }),
  });
  if (!res.ok) throw new Error(`Jupiter swap error: ${res.status}`);
  return res.json();
}
