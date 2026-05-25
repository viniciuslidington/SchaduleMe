import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("renders the routine workspace", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: "ScheduleMe" })).toBeInTheDocument();
    expect(screen.getByLabelText("Entrada guiada")).toBeInTheDocument();
    expect(screen.getByLabelText("Resumo da entrada guiada")).toBeInTheDocument();
    expect(screen.getByLabelText("Restricoes de bem-estar")).toBeInTheDocument();
  });

  it("adds a fixed commitment from the guided intake", () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Nome"), { target: { value: "Trabalho" } });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar entrada" }));

    expect(screen.getByText("Trabalho")).toBeInTheDocument();
    expect(screen.getAllByText("Compromisso fixo").length).toBeGreaterThan(0);
  });
});
