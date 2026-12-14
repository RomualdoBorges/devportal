import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it, vi } from "vitest";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import UsersFilters, { type UserStatusFilter } from "./UsersFilters";

afterEach(() => {
  cleanup();
});

// Configuração reutilizável dos filtros.
function renderFilters(search = "", status: UserStatusFilter = "all") {
  const onSearchChange = vi.fn();
  const onStatusChange = vi.fn();
  const onClearFilters = vi.fn();

  render(
    <UsersFilters
      search={search}
      status={status}
      onSearchChange={onSearchChange}
      onStatusChange={onStatusChange}
      onClearFilters={onClearFilters}
    />,
  );

  return {
    onSearchChange,
    onStatusChange,
    onClearFilters,
  };
}

describe("UsersFilters", () => {
  it("deve exibir os campos de pesquisa e status", () => {
    renderFilters();

    expect(
      screen.getByRole("searchbox", {
        name: "Buscar usuários",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("combobox", {
        name: "Status",
      }),
    ).toBeInTheDocument();
  });

  it("deve comunicar alterações na pesquisa", () => {
    const { onSearchChange } = renderFilters();

    fireEvent.change(
      screen.getByRole("searchbox", {
        name: "Buscar usuários",
      }),
      {
        target: { value: "Ana" },
      },
    );

    expect(onSearchChange).toHaveBeenCalledWith("Ana");
  });

  it("deve comunicar a seleção do status ativo", () => {
    const { onStatusChange } = renderFilters();

    fireEvent.mouseDown(
      screen.getByRole("combobox", {
        name: "Status",
      }),
    );

    fireEvent.click(
      screen.getByRole("option", {
        name: "Ativos",
      }),
    );

    expect(onStatusChange).toHaveBeenCalledWith("active");
  });

  it("deve comunicar a seleção do status inativo", () => {
    const { onStatusChange } = renderFilters();

    fireEvent.mouseDown(
      screen.getByRole("combobox", {
        name: "Status",
      }),
    );

    fireEvent.click(
      screen.getByRole("option", {
        name: "Inativos",
      }),
    );

    expect(onStatusChange).toHaveBeenCalledWith("inactive");
  });

  it("deve desabilitar a limpeza quando não houver filtros", () => {
    renderFilters();

    expect(
      screen.getByRole("button", {
        name: "Limpar filtros",
      }),
    ).toBeDisabled();
  });

  it("deve habilitar a limpeza quando houver pesquisa", () => {
    renderFilters("Ana");

    expect(
      screen.getByRole("button", {
        name: "Limpar filtros",
      }),
    ).toBeEnabled();
  });

  it("deve habilitar a limpeza quando houver filtro de status", () => {
    renderFilters("", "active");

    expect(
      screen.getByRole("button", {
        name: "Limpar filtros",
      }),
    ).toBeEnabled();
  });

  it("deve comunicar a solicitação de limpeza dos filtros", () => {
    const { onClearFilters } = renderFilters("Ana", "active");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Limpar filtros",
      }),
    );

    expect(onClearFilters).toHaveBeenCalledTimes(1);
  });
});
