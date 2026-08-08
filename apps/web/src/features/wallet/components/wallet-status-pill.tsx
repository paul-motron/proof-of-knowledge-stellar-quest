import { Rocket } from "lucide-react";
import { formatAddress } from "@/lib/format";

/** Small pill shown in the nav once a (mock) wallet is connected. */
export function WalletStatusPill({ address }: { address: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1.5 text-sm">
      <Rocket className="size-3.5 text-primary" aria-hidden />
      <span className="font-mono tracking-tight">{formatAddress(address)}</span>
    </div>
  );
}
