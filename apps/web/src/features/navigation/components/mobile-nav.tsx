"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks } from "@/config/nav-links";
import { WalletConnectButton } from "@/features/wallet/components/wallet-connect-button";
import { NavLink } from "./nav-link";

/** Slide-in nav for small screens; mirrors the desktop links from a single source. */
export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" />}
      >
        <Menu className="size-5" aria-hidden />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col gap-8">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-4 px-4" onClick={() => setOpen(false)}>
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="mt-auto px-4 pb-4">
          <WalletConnectButton />
        </div>
      </SheetContent>
    </Sheet>
  );
}
