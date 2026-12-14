import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it, vi } from "vitest";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import UsersPagination from "./UsersPagination";

afterEach(() => {
  cleanup();
});

// Configuração reutilizável da paginação.
function renderPagination(count = 12, page = 0, rowsPerPage = 5) {
  const onPageChange = vi.fn();
  const onRowsPerPageChange = vi.fn();

  render(
    <UsersPagination
      count={count}
      page={page}
      rowsPerPage={rowsPerPage}
      onPageChange={onPageChange}
      onRowsPerPageChange={onRowsPerPageChange}
    />,
  );

  return {
    onPageChange,
    onRowsPerPageChange,
  };
}

describe("UsersPagination", () => {
  it("deve exibir os textos em português", () => {
    renderPagination();

    expect(screen.getByText("Linhas por página:")).toBeInTheDocument();

    expect(screen.getByText("1–5 de 12")).toBeInTheDocument();
  });

  it("deve desabilitar a navegação anterior na primeira página", () => {
    renderPagination();

    expect(
      screen.getByRole("button", {
        name: "Página anterior",
      }),
    ).toBeDisabled();
  });

  it("deve comunicar a navegação para a próxima página", () => {
    const { onPageChange } = renderPagination();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Próxima página",
      }),
    );

    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it("deve comunicar a navegação para a página anterior", () => {
    const { onPageChange } = renderPagination(12, 1);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Página anterior",
      }),
    );

    expect(onPageChange).toHaveBeenCalledWith(0);
  });

  it("deve exibir corretamente o intervalo da segunda página", () => {
    renderPagination(12, 1);

    expect(screen.getByText("6–10 de 12")).toBeInTheDocument();
  });

  it("deve desabilitar o avanço na última página", () => {
    renderPagination(12, 2);

    expect(screen.getByText("11–12 de 12")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Próxima página",
      }),
    ).toBeDisabled();
  });

  it("deve comunicar a alteração de linhas por página", () => {
    const { onRowsPerPageChange } = renderPagination();

    fireEvent.mouseDown(screen.getByRole("combobox"));

    fireEvent.click(
      screen.getByRole("option", {
        name: "10",
      }),
    );

    expect(onRowsPerPageChange).toHaveBeenCalledWith(10);
  });

  it("deve tratar uma listagem sem registros", () => {
    renderPagination(0);

    expect(screen.getByText("0–0 de 0")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Página anterior",
      }),
    ).toBeDisabled();

    expect(
      screen.getByRole("button", {
        name: "Próxima página",
      }),
    ).toBeDisabled();
  });
});
