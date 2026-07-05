'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { WalletReadyState } from '@solana/wallet-adapter-base';
import { Button } from '../ui/button';
import { FlameMark } from '../brand/logo';
import { getChallenge, getWalletBalance, verifySignature } from '@/lib/api';
import { Tier, useStore } from '@/lib/store';

function toBase64(bytes: Uint8Array) {
  let binary = '';
  const chunkSize = 0x8000;

  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.slice(i, i + chunkSize));
  }

  return btoa(binary);
}

export function WalletConnect() {
  const { wallets, publicKey, connected, connecting, select, signMessage, disconnect } = useWallet();
  const { setVisible } = useWalletModal();
  const { session, setWallet, setSession, disconnect: resetStore } = useStore();
  const [error, setError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const authInProgress = useRef(false);

  const availableWallets = useMemo(
    () =>
      wallets.filter((wallet) =>
        [WalletReadyState.Installed, WalletReadyState.Loadable].includes(wallet.readyState)
      ),
    [wallets]
  );

  const handleAuth = useCallback(async () => {
    if (!publicKey || !connected || session.jwt || authInProgress.current) return;

    if (!signMessage) {
      setError('Selected wallet does not support message signing. Try Phantom or Solflare.');
      return;
    }

    authInProgress.current = true;
    setIsSigningIn(true);
    setError(null);

    try {
      const { nonce, message } = await getChallenge();
      const encodedMessage = new TextEncoder().encode(message);
      const signature = await signMessage(encodedMessage);
      const auth = await verifySignature(publicKey.toBase58(), toBase64(signature), nonce);

      setWallet({ connected: true, pubkey: auth.pubkey });
      setSession({
        jwt: auth.token,
        tier: auth.tier as Tier,
        expiresAt: Date.now() + auth.expiresIn * 1000,
      });

      try {
        const balance = await getWalletBalance(auth.token, auth.pubkey);
        setWallet({ balance: balance.sol });
      } catch {
        setWallet({ balance: 0 });
      }
    } catch (err) {
      await disconnect();
      resetStore();
      setError(err instanceof Error ? err.message : 'Wallet authentication failed');
    } finally {
      authInProgress.current = false;
      setIsSigningIn(false);
    }
  }, [connected, disconnect, publicKey, resetStore, session.jwt, setSession, setWallet, signMessage]);

  function handlePrimaryAction() {
    if (!connected) {
      setError(null);
      setVisible(true);
      return;
    }

    void handleAuth();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border/40 bg-card p-8 text-center shadow-lg">
        <div className="mb-6 flex justify-center">
          <FlameMark size={48} />
        </div>
        <h1 className="mb-2 text-2xl font-bold text-foreground">Connect your wallet</h1>
        <p className="mb-8 text-sm text-muted-foreground">
          Supports installed Solana wallets with message signing.
        </p>

        <div className="space-y-3">
          {availableWallets.map((wallet) => (
            <Button
              key={wallet.adapter.name}
              variant="secondary"
              className="w-full justify-start gap-3"
              disabled={connecting || isSigningIn}
              onClick={() => {
                setError(null);
                select(wallet.adapter.name);
                setVisible(true);
              }}
            >
              {wallet.adapter.icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={wallet.adapter.icon} alt="" className="h-6 w-6 rounded-full" />
              ) : (
                <div className="h-6 w-6 rounded-full bg-muted" />
              )}
              {wallet.adapter.name}
            </Button>
          ))}

          <Button
            variant="primary"
            className="w-full"
            disabled={connecting || isSigningIn}
            onClick={handlePrimaryAction}
          >
            {isSigningIn ? 'Waiting for signature...' : connecting ? 'Connecting...' : connected ? 'Sign in' : 'Choose wallet'}
          </Button>
        </div>

        {error && (
          <p className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-left text-xs text-red-500">
            {error}
          </p>
        )}

        <p className="mt-6 text-xs text-muted-foreground">
          By connecting, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}
