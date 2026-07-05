const productionDefaults: Record<string, string> = {
  NEXT_PUBLIC_SITE_URL: "https://arclite.ink",
  NEXT_PUBLIC_API_URL: "https://arclite-f81x.onrender.com",
  NEXT_PUBLIC_RPC_URL: "https://api.mainnet-beta.solana.com",
};

function requirePublicUrl(name: string, fallback: string) {
  const value = process.env[name];
  const defaultValue = process.env.NODE_ENV === "production" ? productionDefaults[name] : fallback;

  if (value || defaultValue) {
    try {
      return new URL(value || defaultValue).toString().replace(/\/$/, "");
    } catch {
      throw new Error(`${name} must be a valid URL`);
    }
  }

  return fallback;
}

export const publicEnv = {
  siteUrl: requirePublicUrl("NEXT_PUBLIC_SITE_URL", "http://localhost:3000"),
  apiUrl: requirePublicUrl("NEXT_PUBLIC_API_URL", "http://localhost:4000"),
  rpcUrl: requirePublicUrl("NEXT_PUBLIC_RPC_URL", "https://api.mainnet-beta.solana.com"),
};
