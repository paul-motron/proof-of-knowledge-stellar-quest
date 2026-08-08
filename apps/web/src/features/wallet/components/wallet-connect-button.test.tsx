import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WalletProvider } from "../wallet-provider";
import { WalletConnectButton } from "./wallet-connect-button";

describe("WalletConnectButton", () => {
  it("shows a connect prompt when disconnected", () => {
    render(
      <WalletProvider>
        <WalletConnectButton />
      </WalletProvider>,
    );

    expect(screen.getByRole("button", { name: /connect wallet/i })).toBeInTheDocument();
  });

  it("opens the wallet picker modal on click", async () => {
    const user = userEvent.setup();
    render(
      <WalletProvider>
        <WalletConnectButton />
      </WalletProvider>,
    );

    await user.click(screen.getByRole("button", { name: /connect wallet/i }));

    expect(screen.getByText("Freighter")).toBeInTheDocument();
    expect(screen.getByText("Stellar Wallet Kit")).toBeInTheDocument();
  });
});
