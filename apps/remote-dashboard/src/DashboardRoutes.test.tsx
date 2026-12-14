import "@testing-library/jest-dom/vitest";

import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import DashboardRoutes from "./DashboardRoutes";

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <DashboardRoutes />
    </MemoryRouter>,
  );
}

describe("DashboardRoutes", () => {
  it("exibe o título e a descrição do Dashboard", () => {
    renderDashboard();

    expect(
      screen.getByRole("heading", {
        name: "Dashboard",
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Visão geral dos indicadores do DevPortal."),
    ).toBeInTheDocument();
  });

  it("exibe os quatro indicadores corretamente", () => {
    renderDashboard();

    const totalCard = screen.getByRole("article", {
      name: "Total de usuários",
    });

    const activeCard = screen.getByRole("article", {
      name: "Usuários ativos",
    });

    const inactiveCard = screen.getByRole("article", {
      name: "Usuários inativos",
    });

    const activityCard = screen.getByRole("article", {
      name: "Taxa de atividade",
    });

    expect(within(totalCard).getByText("8")).toBeInTheDocument();

    expect(within(activeCard).getByText("6")).toBeInTheDocument();

    expect(within(inactiveCard).getByText("2")).toBeInTheDocument();

    expect(within(activityCard).getByText("75.00%")).toBeInTheDocument();
  });

  it("exibe os percentuais corretos", () => {
    renderDashboard();

    expect(
      screen.getByRole("heading", {
        name: "Distribuição de usuários",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("progressbar", {
        name: "Usuários ativos",
      }),
    ).toHaveAttribute("aria-valuenow", "75");

    expect(
      screen.getByRole("progressbar", {
        name: "Usuários inativos",
      }),
    ).toHaveAttribute("aria-valuenow", "25");
  });

  it("exibe o título do banner de apresentação", () => {
    renderDashboard();

    expect(
      screen.getByRole("heading", {
        name: "Visão geral da plataforma",
      }),
    ).toBeInTheDocument();
  });

  it("exibe o título do gráfico comparativo", () => {
    renderDashboard();

    expect(
      screen.getByRole("heading", {
        name: "Comparativo de usuários",
      }),
    ).toBeInTheDocument();
  });

  it("informa que os dados são simulados", () => {
    renderDashboard();

    expect(screen.getByText(/utilizam dados simulados/i)).toBeInTheDocument();
  });
});
