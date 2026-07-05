import { SignJWT, jwtVerify } from 'jose';
import { getEnv } from '../env.js';

export interface JWTPayload {
  sub: string;
  tier: string;
  iat: number;
  exp: number;
}

function getSecret(): Uint8Array {
  return new TextEncoder().encode(getEnv().JWT_SECRET);
}

export async function signJWT(pubkey: string, tier: string): Promise<string> {
  return new SignJWT({ tier })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(pubkey)
    .setIssuedAt()
    .setExpirationTime('15m')
    .sign(getSecret());
}

export async function verifyJWT(token: string): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, getSecret());
  return payload as unknown as JWTPayload;
}
