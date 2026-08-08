import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/features/theme/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WalletProvider } from "@/features/wallet/wallet-provider";
import { SiteHeader } from "@/features/navigation/components/site-header";
import { SiteFooter } from "@/features/landing/components/site-footer";

// Named `--font-sans` (not `--font-geist-sans`) so it lines up with the
// `--font-sans` token shadcn/ui wired into `globals.css`.
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Proof of Knowledge: Stellar Quest",
  description:
    "Learn Stellar blockchain concepts by exploring a galaxy — quests, puzzles, and real on-chain missions across five planets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning is required by next-themes: it sets the
    // `dark` class on <html> before React hydrates, which would otherwise
    // trigger a (harmless) hydration mismatch warning.
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <TooltipProvider delay={150}>
            <WalletProvider>
              <div className="flex min-h-svh flex-col">
                <SiteHeader />
                <main className="flex-1">{children}</main>
                <SiteFooter />
              </div>
            </WalletProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
