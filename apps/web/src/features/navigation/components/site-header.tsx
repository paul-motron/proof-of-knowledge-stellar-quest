import { ExternalLink } from "lucide-react";
import { navLinks } from "@/config/nav-links";
import { siteConfig } from "@/config/site";
import { WalletConnectButton } from "@/features/wallet/components/wallet-connect-button";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <WalletConnectButton />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
