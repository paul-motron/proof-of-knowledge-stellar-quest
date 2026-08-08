import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GameLoopDiagram } from "./game-loop-diagram";

describe("GameLoopDiagram", () => {
  it("renders every step of the game loop", () => {
    render(<GameLoopDiagram />);

    expect(screen.getByText("Connect Wallet")).toBeInTheDocument();
    expect(screen.getByText("Choose Avatar")).toBeInTheDocument();
    expect(screen.getByText("Unlock Next Planet")).toBeInTheDocument();
  });
});
