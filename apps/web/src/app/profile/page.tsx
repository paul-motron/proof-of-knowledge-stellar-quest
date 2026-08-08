"use client";

import { WalletGate } from "@/features/wallet/components/wallet-gate";
import { useWallet } from "@/features/wallet/wallet-provider";
import { formatAddress } from "@/lib/format";

/**
 * Placeholder profile page. XP, badges, achievements, and inventory arrive
 * with the reward system in a later milestone — this only establishes the
 * route and the wallet-gated pattern.
 */
export default function ProfilePage() {
  return (
    <WalletGate>
      <ProfileContent />
    </WalletGate>
  );
}

function ProfileContent() {
  const { address } = useWallet();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold">Your Profile</h1>
      <p className="mt-2 font-mono text-sm text-muted-foreground">
        Connected as {address ? formatAddress(address) : "…"}
      </p>
      <p className="mt-8 text-muted-foreground">
        XP, levels, badges, and achievements land alongside the reward
        system in a future milestone.
      </p>
    </div>
  );
}
