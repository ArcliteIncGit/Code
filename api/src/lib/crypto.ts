import { verify } from 'crypto';
import { PublicKey } from '@solana/web3.js';

export function verifyEd25519Signature(
  message: string,
  signature: string,
  pubkey: string
): boolean {
  try {
    const messageBytes = Buffer.from(message, 'utf-8');
    const signatureBytes = Buffer.from(signature, 'base64');
    const pubkeyBytes = new PublicKey(pubkey).toBytes();

    const key = Buffer.concat([
      Buffer.from('302a300506032b6570032100', 'hex'),
      pubkeyBytes,
    ]);

    return verify(null, messageBytes, { key, format: 'der', type: 'spki' }, signatureBytes);
  } catch {
    return false;
  }
}
