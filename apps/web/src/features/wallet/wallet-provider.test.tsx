import { describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { useWallet, WalletProvider } from "./wallet-provider";

function Probe() {
  const { isConnected, address, connect, disconnect } = useWallet();
  return (
    <div>
      <span data-testid="status">{isConnected ? "connected" : "disconnected"}</span>
      <span data-testid="address">{address ?? "none"}</span>
      <button onClick={() => connect("freighter")}>connect</button>
      <button onClick={disconnect}>disconnect</button>
    </div>
  );
}

describe("WalletProvider", () => {
  it("starts disconnected with no address", () => {
    render(
      <WalletProvider>
        <Probe />
      </WalletProvider>,
    );

    expect(screen.getByTestId("status")).toHaveTextContent("disconnected");
    expect(screen.getByTestId("address")).toHaveTextContent("none");
  });

  it("connects to a mock address and can disconnect", async () => {
    render(
      <WalletProvider>
        <Probe />
      </WalletProvider>,
    );

    await act(async () => {
      screen.getByText("connect").click();
      // The mock connect() has an internal delay before resolving.
      await new Promise((resolve) => setTimeout(resolve, 700));
    });

    expect(screen.getByTestId("status")).toHaveTextContent("connected");
    expect(screen.getByTestId("address")).not.toHaveTextContent("none");

    act(() => {
      screen.getByText("disconnect").click();
    });

    expect(screen.getByTestId("status")).toHaveTextContent("disconnected");
  });
});
