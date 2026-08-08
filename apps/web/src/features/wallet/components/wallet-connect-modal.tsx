"use client";

import * as React from "react";
import { Loader2, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { WALLET_PROVIDER_OPTIONS } from "../types";
import { useWallet } from "../wallet-provider";

interface WalletConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Wallet picker modal. Selecting a provider triggers the mock `connect()`
 * flow from `WalletProvider` — no real wallet extension is invoked yet.
 */
export function WalletConnectModal({
  open,
  onOpenChange,
}: WalletConnectModalProps) {
  const { connect, isConnecting } = useWallet();
  const [pendingId, setPendingId] = React.useState<string | null>(null);

  async function handleSelect(providerId: (typeof WALLET_PROVIDER_OPTIONS)[number]["id"]) {
    setPendingId(providerId);
    await connect(providerId);
    setPendingId(null);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" aria-hidden />
            Connect a Wallet
          </DialogTitle>
          <DialogDescription>
            Choose a wallet to continue your mission across the galaxy.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2">
          {WALLET_PROVIDER_OPTIONS.map((option) => {
            const isPending = isConnecting && pendingId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                disabled={isConnecting}
                onClick={() => handleSelect(option.id)}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-card/40 px-4 py-3 text-left transition-colors hover:border-primary/50 hover:bg-card disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>
                  <span className="block text-sm font-medium">{option.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {option.description}
                  </span>
                </span>
                {isPending && (
                  <Loader2 className="size-4 animate-spin text-primary" aria-hidden />
                )}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground">
          Simulated for now — real wallet integration lands in Milestone 2.
        </p>
      </DialogContent>
    </Dialog>
  );
}
