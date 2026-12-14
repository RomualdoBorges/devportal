import "@testing-library/jest-dom/vitest";

import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import ReportsRoutes from "./ReportsRoutes";
import { downloadReportsCsv } from "./utils/exportCsv";

/**
 * Simula o download para verificar os registros exportados.
 */
vi.mock("./utils/exportCsv", () => ({
  downloadReportsCsv: vi.fn(),
}));

function renderReports() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <ReportsRoutes />
    </MemoryRouter>,
  );
}

function getDataRows() {
  return within(screen.getByRole("table")).getAllByRole("row").slice(1);
}

function changeSearch(value: string) {
  fireEvent.change(
    screen.getByRole("searchbox", {
      name: "Buscar usuários",
    }),
    {
      target: { value },
    },
  );
}

function changeStatus(value: string) {
  fireEvent.change(
    screen.getByRole("combobox", {
      name: "Status",
    }),
    {
      target: { value },
    },
  );
}

describe("ReportsRoutes", () => {
  it("deve exibir os oito registros inicialmente", () => {
    renderReports();

    expect(
      screen.getByRole("heading", {
        name: "Relatórios",
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(getDataRows()).toHaveLength(8);

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();

    expect(screen.getByText("Rafael Lima")).toBeInTheDocument();
  });

  it("deve filtrar usuários pelo nome", () => {
    renderReports();

    changeSearch("Ana Silva");

    expect(getDataRows()).toHaveLength(1);

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();

    expect(screen.queryByText("Carlos Souza")).not.toBeInTheDocument();
  });

  it("deve filtrar usuários pelo e-mail", () => {
    renderReports();

    changeSearch("rafael@devportal.com");

    expect(getDataRows()).toHaveLength(1);

    expect(screen.getByText("Rafael Lima")).toBeInTheDocument();
  });

  it("deve filtrar usuários inativos", () => {
    renderReports();

    changeStatus("Inativo");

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

    changeStatus("Ativo");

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

  it("deve desabilitar a exportação sem registros", () => {
    renderReports();

    changeSearch("Usuário inexistente");

    expect(screen.getByText("Nenhum registro encontrado.")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Exportar CSV",
      }),
    ).toBeDisabled();
  });

  it("deve exportar somente os registros filtrados", () => {
    vi.mocked(downloadReportsCsv).mockClear();

    renderReports();

    changeStatus("Inativo");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Exportar CSV",
      }),
    );

    expect(downloadReportsCsv).toHaveBeenCalledTimes(1);

    const exportedReports = vi.mocked(downloadReportsCsv).mock.calls[0][0];

    expect(exportedReports).toHaveLength(2);

    expect(exportedReports.map((user) => user.name)).toEqual([
      "Mariana Costa",
      "Rafael Lima",
    ]);
  });

  it("deve exibir o título do banner de apresentação", () => {
    renderReports();

    expect(
      screen.getByRole("heading", {
        name: "Dados que geram conhecimento",
      }),
    ).toBeInTheDocument();
  });

  it("deve exibir os indicadores iniciais", () => {
    renderReports();

    const totalCard = screen.getByRole("article", {
      name: "Total de registros",
    });

    const activeCard = screen.getByRole("article", {
      name: "Usuários ativos",
    });

    const inactiveCard = screen.getByRole("article", {
      name: "Usuários inativos",
    });

    expect(within(totalCard).getByText("8")).toBeInTheDocument();

    expect(within(activeCard).getByText("6")).toBeInTheDocument();

    expect(within(inactiveCard).getByText("2")).toBeInTheDocument();
  });

  it("deve atualizar os indicadores após aplicar filtros", () => {
    renderReports();

    changeStatus("Inativo");

    const totalCard = screen.getByRole("article", {
      name: "Total de registros",
    });

    const activeCard = screen.getByRole("article", {
      name: "Usuários ativos",
    });

    const inactiveCard = screen.getByRole("article", {
      name: "Usuários inativos",
    });

    expect(within(totalCard).getByText("2")).toBeInTheDocument();

    expect(within(activeCard).getByText("0")).toBeInTheDocument();

    expect(within(inactiveCard).getByText("2")).toBeInTheDocument();
  });

  it("deve limpar todos os filtros", () => {
    renderReports();

    changeSearch("Mariana");
    changeStatus("Inativo");

    fireEvent.change(screen.getByLabelText("Data inicial"), {
      target: { value: "2026-01-01" },
    });

    fireEvent.change(screen.getByLabelText("Data final"), {
      target: { value: "2026-12-31" },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Limpar filtros",
      }),
    );

    expect(getDataRows()).toHaveLength(8);

    expect(
      screen.getByRole("searchbox", {
        name: "Buscar usuários",
      }),
    ).toHaveValue("");

    expect(
      screen.getByRole("combobox", {
        name: "Status",
      }),
    ).toHaveValue("Todos");

    expect(screen.getByLabelText("Data inicial")).toHaveValue("");

    expect(screen.getByLabelText("Data final")).toHaveValue("");
  });

  it("deve desabilitar a limpeza sem filtros ativos", () => {
    renderReports();

    expect(
      screen.getByRole("button", {
        name: "Limpar filtros",
      }),
    ).toBeDisabled();
  });

  it("deve identificar um período inválido", () => {
    renderReports();

    fireEvent.change(screen.getByLabelText("Data inicial"), {
      target: { value: "2026-08-01" },
    });

    fireEvent.change(screen.getByLabelText("Data final"), {
      target: { value: "2026-01-01" },
    });

    expect(
      screen.getByText("A data inicial não pode ser posterior à data final."),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Exportar CSV",
      }),
    ).toBeDisabled();
  });

  it("deve informar que os dados são simulados", () => {
    renderReports();

    expect(screen.getByText(/utilizam dados simulados/i)).toBeInTheDocument();
  });

  describe("Paginação dos relatórios", () => {
    function selectFiveRows() {
      fireEvent.mouseDown(
        screen.getByRole("combobox", {
          name: "Linhas por página:",
        }),
      );

      fireEvent.click(screen.getByRole("option", { name: "5" }));
    }

    it("deve navegar entre as páginas", () => {
      renderReports();

      selectFiveRows();

      expect(getDataRows()).toHaveLength(5);

      fireEvent.click(
        screen.getByRole("button", {
          name: "Próxima página",
        }),
      );

      expect(getDataRows()).toHaveLength(3);

      fireEvent.click(
        screen.getByRole("button", {
          name: "Página anterior",
        }),
      );

      expect(getDataRows()).toHaveLength(5);
    });

    it("deve retornar à primeira página ao aplicar filtros", () => {
      renderReports();

      selectFiveRows();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Próxima página",
        }),
      );

      changeStatus("Inativo");

      expect(getDataRows()).toHaveLength(2);

      expect(screen.getByText("Mariana Costa")).toBeInTheDocument();

      expect(screen.getByText("Rafael Lima")).toBeInTheDocument();
    });

    it("deve exportar todos os registros independentemente da página", () => {
      vi.mocked(downloadReportsCsv).mockClear();

      renderReports();

      selectFiveRows();

      expect(getDataRows()).toHaveLength(5);

      fireEvent.click(
        screen.getByRole("button", {
          name: "Exportar CSV",
        }),
      );

      expect(downloadReportsCsv).toHaveBeenCalledTimes(1);

      expect(vi.mocked(downloadReportsCsv).mock.calls[0][0]).toHaveLength(8);
    });
  });
});
