/**
 * Wallet feature types.
 *
 * This is the contract the rest of the app codes against. In Milestone 1
 * it's backed by a mock implementation (see `wallet-provider.tsx`) that
 * fakes a connection with no real signing or network calls. Milestone 2
 * swaps the mock for real Freighter / Stellar Wallet Kit calls — every
 * other feature that reads wallet state via `useWallet()` should not need
 * to change when that happens.
 */

/** Wallet providers we plan to support. Extend this union to add another. */
export type WalletProviderId = "freighter" | "stellar-wallet-kit";

export interface WalletProviderOption {
  id: WalletProviderId;
  name: string;
  description: string;
}

/** The list of wallet options shown in the connect modal. */
export const WALLET_PROVIDER_OPTIONS: WalletProviderOption[] = [
  {
    id: "freighter",
    name: "Freighter",
    description: "Browser extension wallet for Stellar.",
  },
  {
    id: "stellar-wallet-kit",
    name: "Stellar Wallet Kit",
    description: "Connect with any supported Stellar wallet.",
  },
];

export interface WalletState {
  /** Whether a wallet is currently connected. */
  isConnected: boolean;
  /** Public Stellar address of the connected wallet, if any. */
  address: string | null;
  /** Which provider the (mock) connection came from. */
  providerId: WalletProviderId | null;
  /** True while a connect attempt is in flight. */
  isConnecting: boolean;
}

export interface WalletContextValue extends WalletState {
  connect: (providerId: WalletProviderId) => Promise<void>;
  disconnect: () => void;
}
