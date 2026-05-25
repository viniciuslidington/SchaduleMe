import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("renders the routine workspace", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: "ScheduleMe" })).toBeInTheDocument();
    expect(screen.getByLabelText("Entrada guiada")).toBeInTheDocument();
    expect(screen.getByLabelText("Blocos planejados")).toBeInTheDocument();
  });
});
