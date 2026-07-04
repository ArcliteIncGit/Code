const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

function getHeaders(jwt: string | null) {
  const h: Record<string, string> = { "Content-Type": "application/json" };
  if (jwt) h["Authorization"] = `Bearer ${jwt}`;
  return h;
}

export async function getChallenge() {
  const res = await fetch(`${API_URL}/v1/auth/challenge`);
  if (!res.ok) throw new Error("Failed to get challenge");
  return res.json() as Promise<{ nonce: string; message: string }>;
}

export async function verifySignature(pubkey: string, signature: string, nonce: string) {
  const res = await fetch(`${API_URL}/v1/auth/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pubkey, signature, nonce }),
  });
  if (!res.ok) throw new Error("Verification failed");
  return res.json() as Promise<{ token: string; pubkey: string; tier: string; expiresIn: number }>;
}

export async function getWalletBalance(jwt: string, pubkey: string) {
  const res = await fetch(`${API_URL}/v1/wallet/balance?pubkey=${pubkey}`, {
    headers: getHeaders(jwt),
  });
  if (!res.ok) throw new Error("Failed to fetch balance");
  return res.json() as Promise<{ pubkey: string; lamports: number; sol: number }>;
}

export async function getWalletTokens(jwt: string, pubkey: string) {
  const res = await fetch(`${API_URL}/v1/wallet/tokens?pubkey=${pubkey}`, {
    headers: getHeaders(jwt),
  });
  if (!res.ok) throw new Error("Failed to fetch tokens");
  return res.json() as Promise<{ tokens: Array<{ mint: string; symbol: string; balance: number; usdValue: number }> }>;
}

export async function getUserProfile(jwt: string) {
  const res = await fetch(`${API_URL}/v1/user/profile`, { headers: getHeaders(jwt) });
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
}

export async function streamChat(
  jwt: string,
  message: string,
  model: string,
  onToken: (token: string) => void,
  onDone: () => void
) {
  const res = await fetch(`${API_URL}/v1/chat/completions`, {
    method: "POST",
    headers: getHeaders(jwt),
    body: JSON.stringify({
      messages: [{ role: "user", content: message }],
      model_preference: model,
    }),
  });

  if (!res.ok) throw new Error("Chat request failed");
  if (!res.body) { onDone(); return; }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split("\n");
    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6);
        if (data === "[DONE]") { onDone(); return; }
        try {
          const parsed = JSON.parse(data);
          if (parsed.choices?.[0]?.delta?.content) {
            onToken(parsed.choices[0].delta.content);
          }
        } catch { /* skip non-JSON lines */ }
      }
    }
  }
  onDone();
}
