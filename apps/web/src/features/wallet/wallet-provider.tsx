"use client";

import * as React from "react";
import type {
  WalletContextValue,
  WalletProviderId,
  WalletState,
} from "./types";

const WalletContext = React.createContext<WalletContextValue | null>(null);

const INITIAL_STATE: WalletState = {
  isConnected: false,
  address: null,
  providerId: null,
  isConnecting: false,
};

/** A believable-looking fake Stellar public key for the mock connection. */
function fakeAddress(providerId: WalletProviderId): string {
  const seed = providerId === "freighter" ? "F" : "K";
  const body = seed.repeat(6) + "STELLARQUEST" + "X".repeat(30);
  return `G${body}`.slice(0, 56).toUpperCase();
}

/**
 * Mock wallet context for Milestone 1.
 *
 * `connect()` simulates the latency and shape of a real wallet connection
 * (Freighter / Stellar Wallet Kit) without touching any wallet extension
 * or network — no `@stellar/freighter-api` calls happen here yet. Swap
 * the body of `connect`/`disconnect` for real SDK calls in Milestone 2;
 * everything that consumes `useWallet()` is written against the final
 * shape already and shouldn't need to change.
 */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<WalletState>(INITIAL_STATE);

  const connect = React.useCallback(async (providerId: WalletProviderId) => {
    setState((prev) => ({ ...prev, isConnecting: true }));

    // Simulate the round-trip to a wallet extension/popup.
    await new Promise((resolve) => setTimeout(resolve, 600));

    setState({
      isConnected: true,
      address: fakeAddress(providerId),
      providerId,
      isConnecting: false,
    });
  }, []);

  const disconnect = React.useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  const value = React.useMemo<WalletContextValue>(
    () => ({ ...state, connect, disconnect }),
    [state, connect, disconnect],
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

export function useWallet(): WalletContextValue {
  const context = React.useContext(WalletContext);
  if (!context) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
