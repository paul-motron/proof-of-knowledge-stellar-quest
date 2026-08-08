"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/features/wallet/wallet-provider";
import { WalletConnectModal } from "@/features/wallet/components/wallet-connect-modal";
import { StarfieldBackground } from "./starfield-background";

export function Hero() {
  const { isConnected } = useWallet();
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-border/60 px-4 py-28 text-center sm:px-6 sm:py-36">
      <StarfieldBackground />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-auto max-w-3xl"
      >
        <span className="mb-6 inline-flex items-center rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          Open source · Built on Stellar
        </span>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Learn Stellar by{" "}
          <span className="text-nebula-gradient">exploring the galaxy</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-balance text-muted-foreground sm:text-lg">
          Quests, puzzles, and real on-chain missions across five planets.
          Earn XP, badges, and rewards — no docs required.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {isConnected ? (
            <Button
              size="lg"
              className="shadow-glow-primary"
              render={<Link href="/galaxy" />}
            >
              Launch Mission <ArrowRight className="size-4" aria-hidden />
            </Button>
          ) : (
            <Button
              size="lg"
              className="shadow-glow-primary"
              onClick={() => setWalletModalOpen(true)}
            >
              Launch Mission <ArrowRight className="size-4" aria-hidden />
            </Button>
          )}
          <Button size="lg" variant="outline" render={<Link href="/roadmap" />}>
            View Roadmap
          </Button>
        </div>
      </motion.div>

      <WalletConnectModal open={walletModalOpen} onOpenChange={setWalletModalOpen} />
    </section>
  );
}
