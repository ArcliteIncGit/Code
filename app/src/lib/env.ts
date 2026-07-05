function requirePublicUrl(name: string, fallback: string) {
  const value = process.env[name];

  if (value) {
    try {
      return new URL(value).toString().replace(/\/$/, "");
    } catch {
      throw new Error(`${name} must be a valid URL`);
    }
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(`${name} is required in production`);
  }

  return fallback;
}

export const publicEnv = {
  siteUrl: requirePublicUrl("NEXT_PUBLIC_SITE_URL", "http://localhost:3000"),
  apiUrl: requirePublicUrl("NEXT_PUBLIC_API_URL", "http://localhost:4000"),
  rpcUrl: requirePublicUrl("NEXT_PUBLIC_RPC_URL", "https://api.mainnet-beta.solana.com"),
};
