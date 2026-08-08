"use client";

import * as React from "react";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "../wallet-provider";
import { WalletConnectModal } from "./wallet-connect-modal";

/**
 * Gates a page/section behind a connected wallet. Renders `children` once
 * `isConnected` is true; otherwise shows a connect prompt.
 *
 * Used by pages like `/galaxy` and `/profile` that need a wallet identity.
 * Wrap any future gated route the same way.
 */
export function WalletGate({ children }: { children: React.ReactNode }) {
  const { isConnected } = useWallet();
  const [modalOpen, setModalOpen] = React.useState(false);

  if (isConnected) return <>{children}</>;

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-full border border-border/60 bg-card/60">
        <Rocket className="size-6 text-primary" aria-hidden />
      </span>
      <h1 className="text-xl font-semibold">Connect your wallet to continue</h1>
      <p className="text-sm text-muted-foreground">
        Your wallet address is your identity across the galaxy — connect one
        to land on a planet.
      </p>
      <Button className="shadow-glow-primary" onClick={() => setModalOpen(true)}>
        Connect Wallet
      </Button>
      <WalletConnectModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
