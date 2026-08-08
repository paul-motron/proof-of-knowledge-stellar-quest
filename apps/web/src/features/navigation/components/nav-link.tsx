"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavLink as NavLinkConfig } from "@/config/nav-links";

export function NavLink({ label, href, comingSoon }: NavLinkConfig) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "text-sm text-muted-foreground transition-colors hover:text-foreground",
        isActive && "text-foreground",
      )}
    >
      {label}
      {comingSoon && (
        <span className="ml-1.5 rounded-full border border-border/60 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground/80">
          Soon
        </span>
      )}
    </Link>
  );
}
