"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * App-wide theme context, built on `next-themes`.
 *
 * Stellar Quest is dark-mode-first: the MVP only ships a fully designed
 * dark theme, so we default to it and don't follow the OS light/dark
 * preference. The provider is still wired up the way a real toggle would
 * expect (`attribute="class"`), so adding a light theme + a toggle button
 * later is a matter of designing the tokens and adding a UI control — no
 * changes needed here.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
