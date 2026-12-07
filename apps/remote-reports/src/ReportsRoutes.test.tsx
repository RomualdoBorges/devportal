import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ReportsRoutes from "./ReportsRoutes";
import { downloadReportsCsv } from "./utils/exportCsv";

/**
 * Substitui o download real por uma função simulada.
 *
 * Assim podemos verificar os registros enviados
 * para exportação sem baixar arquivos nos testes.
 */
vi.mock("./utils/exportCsv", () => ({
  downloadReportsCsv: vi.fn(),
}));

/**
 * Renderiza o Remote Reports isoladamente.
 *
 * A rota index corresponde à raiz do
 * roteador utilizado neste teste.
 */
function renderReports() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <ReportsRoutes />
    </MemoryRouter>,
  );
}
/**
 * Obtém as linhas de dados da tabela,
 * desconsiderando o cabeçalho.
 */
function getDataRows() {
  return within(screen.getByRole("table")).getAllByRole("row").slice(1);
}

describe("ReportsRoutes", () => {
  it("deve exibir os oito registros inicialmente", () => {
    renderReports();

    expect(
      screen.getByRole("heading", { name: "Relatórios" }),
    ).toBeInTheDocument();

    expect(getDataRows()).toHaveLength(8);

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
    expect(screen.getByText("Rafael Lima")).toBeInTheDocument();
  });

  it("deve filtrar usuários pelo nome", () => {
    renderReports();

    const search = screen.getByRole("searchbox", {
      name: "Buscar usuários",
    });

    fireEvent.change(search, {
      target: { value: "Ana Silva" },
    });

    expect(getDataRows()).toHaveLength(1);
    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
    expect(screen.queryByText("Carlos Souza")).not.toBeInTheDocument();
  });

  it("deve filtrar usuários pelo e-mail", () => {
    renderReports();

    fireEvent.change(
      screen.getByRole("searchbox", { name: "Buscar usuários" }),
      {
        target: { value: "rafael@devportal.com" },
      },
    );

    expect(getDataRows()).toHaveLength(1);
    expect(screen.getByText("Rafael Lima")).toBeInTheDocument();
  });

  it("deve filtrar usuários inativos", () => {
    renderReports();

    fireEvent.change(screen.getByRole("combobox", { name: "Status" }), {
      target: { value: "Inativo" },
    });

    expect(getDataRows()).toHaveLength(2);
    expect(screen.getByText("Mariana Costa")).toBeInTheDocument();
    expect(screen.getByText("Rafael Lima")).toBeInTheDocument();
    expect(screen.queryByText("Ana Silva")).not.toBeInTheDocument();
  });

  it("deve filtrar pela data inicial", () => {
    renderReports();

    fireEvent.change(screen.getByLabelText("Data inicial"), {
      target: { value: "2026-07-01" },
    });

    expect(getDataRows()).toHaveLength(2);
    expect(screen.getByText("Fernanda Alves")).toBeInTheDocument();
    expect(screen.getByText("Bruno Ferreira")).toBeInTheDocument();
  });

  it("deve filtrar pela data final", () => {
    renderReports();

    fireEvent.change(screen.getByLabelText("Data final"), {
      target: { value: "2026-03-31" },
    });

    expect(getDataRows()).toHaveLength(3);
    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
    expect(screen.getByText("Carlos Souza")).toBeInTheDocument();
    expect(screen.getByText("Mariana Costa")).toBeInTheDocument();
  });

  it("deve combinar filtros de status e período", () => {
    renderReports();

    fireEvent.change(screen.getByRole("combobox", { name: "Status" }), {
      target: { value: "Ativo" },
    });

    fireEvent.change(screen.getByLabelText("Data inicial"), {
      target: { value: "2026-04-01" },
    });

    fireEvent.change(screen.getByLabelText("Data final"), {
      target: { value: "2026-06-30" },
    });

    expect(getDataRows()).toHaveLength(2);
    expect(screen.getByText("Pedro Santos")).toBeInTheDocument();
    expect(screen.getByText("Juliana Oliveira")).toBeInTheDocument();
  });

  it("deve desabilitar a exportação quando não houver registros", () => {
    renderReports();

    fireEvent.change(
      screen.getByRole("searchbox", { name: "Buscar usuários" }),
      {
        target: { value: "Usuário inexistente" },
      },
    );

    expect(screen.getByText("Nenhum registro encontrado.")).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Exportar CSV" })).toBeDisabled();
  });

  it("deve exportar somente os registros filtrados", () => {
    vi.mocked(downloadReportsCsv).mockClear();

    renderReports();

    fireEvent.change(screen.getByRole("combobox", { name: "Status" }), {
      target: { value: "Inativo" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Exportar CSV" }));

    expect(downloadReportsCsv).toHaveBeenCalledTimes(1);

    const exportedReports = vi.mocked(downloadReportsCsv).mock.calls[0][0];

    expect(exportedReports).toHaveLength(2);
    expect(exportedReports.map((user) => user.name)).toEqual([
      "Mariana Costa",
      "Rafael Lima",
    ]);
  });
});
