import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it, vi } from "vitest";

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";

import { MemoryRouter, Route, Routes } from "react-router-dom";

import { UsersProvider } from "../contexts/UsersProvider";

import UsersPage from "./UsersPage";

// Dados simulados exclusivos dos testes de integração.
// Permitem validar a navegação entre diferentes páginas.
vi.mock("../mocks/users", () => ({
  mockUsers: [
    {
      id: 1,
      name: "Ana Silva",
      email: "ana@devportal.com",
      status: "active",
    },
    {
      id: 2,
      name: "Carlos Souza",
      email: "carlos@devportal.com",
      status: "active",
    },
    {
      id: 3,
      name: "Mariana Costa",
      email: "mariana@devportal.com",
      status: "inactive",
    },
    {
      id: 4,
      name: "Pedro Santos",
      email: "pedro@devportal.com",
      status: "active",
    },
    {
      id: 5,
      name: "Juliana Oliveira",
      email: "juliana@devportal.com",
      status: "inactive",
    },
    {
      id: 6,
      name: "Rafael Lima",
      email: "rafael@devportal.com",
      status: "active",
    },
    {
      id: 7,
      name: "Fernanda Alves",
      email: "fernanda@devportal.com",
      status: "active",
    },
    {
      id: 8,
      name: "Bruno Ferreira",
      email: "bruno@devportal.com",
      status: "inactive",
    },
  ],
}));

afterEach(() => {
  cleanup();
});

// Renderiza a página com o contexto real de usuários.
function renderUsersPage() {
  return render(
    <MemoryRouter initialEntries={["/usuarios"]}>
      <UsersProvider>
        <Routes>
          <Route path="/usuarios" element={<UsersPage />} />
        </Routes>
      </UsersProvider>
    </MemoryRouter>,
  );
}

// Retorna a tabela de usuários.
function getUsersTable() {
  return screen.getByRole("table", {
    name: "Tabela de usuários",
  });
}

// Atualiza o campo de pesquisa.
function searchUsers(value: string) {
  fireEvent.change(
    screen.getByRole("searchbox", {
      name: "Buscar usuários",
    }),
    {
      target: { value },
    },
  );
}

// Seleciona um filtro de status.
function selectStatus(label: "Todos os status" | "Ativos" | "Inativos") {
  fireEvent.mouseDown(
    screen.getByRole("combobox", {
      name: "Status",
    }),
  );

  fireEvent.click(
    screen.getByRole("option", {
      name: label,
    }),
  );
}

// Avança para a próxima página.
function nextPage() {
  fireEvent.click(
    screen.getByRole("button", {
      name: "Próxima página",
    }),
  );
}

// Altera a quantidade de registros por página.
function changeRowsPerPage(value: number) {
  const pagination = screen
    .getByText("Linhas por página:")
    .closest(".MuiTablePagination-root");

  if (!pagination) {
    throw new Error("Paginação não encontrada.");
  }

  fireEvent.mouseDown(within(pagination as HTMLElement).getByRole("combobox"));

  fireEvent.click(
    screen.getByRole("option", {
      name: String(value),
    }),
  );
}

describe("UsersPage — integração", () => {
  it("deve exibir cinco usuários na primeira página", () => {
    renderUsersPage();

    expect(within(getUsersTable()).getAllByRole("row")).toHaveLength(6);

    expect(screen.getByText("1–5 de 8")).toBeInTheDocument();

    expect(screen.queryByText("Rafael Lima")).not.toBeInTheDocument();
  });

  it("deve exibir os usuários restantes na segunda página", () => {
    renderUsersPage();

    nextPage();

    expect(screen.getByText("6–8 de 8")).toBeInTheDocument();

    expect(screen.getByText("Rafael Lima")).toBeInTheDocument();

    expect(screen.getByText("Fernanda Alves")).toBeInTheDocument();

    expect(screen.getByText("Bruno Ferreira")).toBeInTheDocument();

    expect(screen.queryByText("Ana Silva")).not.toBeInTheDocument();
  });

  it("deve retornar à primeira página ao navegar para trás", () => {
    renderUsersPage();

    nextPage();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Página anterior",
      }),
    );

    expect(screen.getByText("1–5 de 8")).toBeInTheDocument();

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
  });

  it("deve filtrar somente usuários ativos", () => {
    renderUsersPage();

    selectStatus("Ativos");

    expect(within(getUsersTable()).getAllByText("Ativo")).toHaveLength(5);

    expect(
      within(getUsersTable()).queryByText("Inativo"),
    ).not.toBeInTheDocument();

    expect(screen.getByText("1–5 de 5")).toBeInTheDocument();
  });

  it("deve filtrar somente usuários inativos", () => {
    renderUsersPage();

    selectStatus("Inativos");

    expect(within(getUsersTable()).getAllByText("Inativo")).toHaveLength(3);

    expect(
      within(getUsersTable()).queryByText("Ativo"),
    ).not.toBeInTheDocument();

    expect(screen.getByText("1–3 de 3")).toBeInTheDocument();
  });

  it("deve combinar a pesquisa com o filtro de status", () => {
    renderUsersPage();

    searchUsers("Mariana");
    selectStatus("Inativos");

    expect(screen.getByText("Mariana Costa")).toBeInTheDocument();

    expect(screen.getByText("1–1 de 1")).toBeInTheDocument();

    selectStatus("Ativos");

    expect(screen.getByText("Nenhum usuário encontrado.")).toBeInTheDocument();

    expect(screen.getByText("0–0 de 0")).toBeInTheDocument();
  });

  it("deve retornar à primeira página ao pesquisar", () => {
    renderUsersPage();

    nextPage();
    searchUsers("Ana Silva");

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();

    expect(screen.getByText("1–1 de 1")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Página anterior",
      }),
    ).toBeDisabled();
  });

  it("deve retornar à primeira página ao alterar o status", () => {
    renderUsersPage();

    nextPage();
    selectStatus("Inativos");

    expect(screen.getByText("1–3 de 3")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Página anterior",
      }),
    ).toBeDisabled();
  });

  it("deve restaurar a listagem ao limpar os filtros", () => {
    renderUsersPage();

    searchUsers("Ana");
    selectStatus("Ativos");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Limpar filtros",
      }),
    );

    expect(
      screen.getByRole("searchbox", {
        name: "Buscar usuários",
      }),
    ).toHaveValue("");

    expect(
      screen.getByRole("combobox", {
        name: "Status",
      }),
    ).toHaveTextContent("Todos os status");

    expect(screen.getByText("1–5 de 8")).toBeInTheDocument();
  });

  it("deve retornar à primeira página ao alterar linhas por página", () => {
    renderUsersPage();

    nextPage();
    changeRowsPerPage(10);

    expect(screen.getByText("1–8 de 8")).toBeInTheDocument();

    expect(within(getUsersTable()).getAllByRole("row")).toHaveLength(9);

    expect(
      screen.getByRole("button", {
        name: "Página anterior",
      }),
    ).toBeDisabled();
  });

  it("deve manter os indicadores independentes dos filtros", () => {
    renderUsersPage();

    const overview = screen.getByRole("region", {
      name: "Indicadores de usuários",
    });

    const initialIndicators = overview.textContent;

    searchUsers("Ana Silva");
    selectStatus("Ativos");

    expect(overview.textContent).toBe(initialIndicators);

    expect(screen.getByText("1–1 de 1")).toBeInTheDocument();
  });
});
