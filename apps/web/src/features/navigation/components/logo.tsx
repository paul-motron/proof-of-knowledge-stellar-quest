import Link from "next/link";
import { Sparkle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-medium">
      <span className="flex size-7 items-center justify-center rounded-full bg-nebula-gradient shadow-glow-primary">
        <Sparkle className="size-4 text-white" aria-hidden />
      </span>
      <span className="hidden sm:inline">{siteConfig.shortName}</span>
    </Link>
  );
}
