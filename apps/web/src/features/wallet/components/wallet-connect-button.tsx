"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useWallet } from "../wallet-provider";
import { WalletConnectModal } from "./wallet-connect-modal";
import { WalletStatusPill } from "./wallet-status-pill";

/**
 * Entry point for the wallet flow: shows a "Connect Wallet" button when
 * disconnected, or a status pill + disconnect action once connected.
 */
export function WalletConnectButton() {
  const { isConnected, isConnecting, address, disconnect } = useWallet();
  const [modalOpen, setModalOpen] = React.useState(false);

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <WalletStatusPill address={address} />
        <Button variant="ghost" size="sm" onClick={disconnect}>
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <>
      <Button
        onClick={() => setModalOpen(true)}
        disabled={isConnecting}
        className="shadow-glow-primary"
      >
        {isConnecting ? "Connecting…" : "Connect Wallet"}
      </Button>
      <WalletConnectModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  );
}
