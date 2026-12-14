import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it } from "vitest";

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";

import { MemoryRouter, Route, Routes } from "react-router-dom";

import type { User } from "../mocks/users";

import UsersTable from "./UsersTable";

// Dados isolados para os testes da tabela.
const testUsers: User[] = [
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
];

afterEach(() => {
  cleanup();
});

// Renderiza a tabela dentro de um ambiente de rotas.
function renderTable(users: User[] = testUsers) {
  return render(
    <MemoryRouter initialEntries={["/usuarios"]}>
      <Routes>
        <Route path="/usuarios" element={<UsersTable users={users} />} />

        <Route path="/usuarios/:id" element={<h1>Detalhes do usuário</h1>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("UsersTable", () => {
  it("deve exibir os usuários recebidos", () => {
    renderTable();

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();

    expect(screen.getByText("Carlos Souza")).toBeInTheDocument();

    expect(screen.getByText("Mariana Costa")).toBeInTheDocument();
  });

  it("deve exibir os e-mails dos usuários", () => {
    renderTable();

    expect(screen.getByText("ana@devportal.com")).toBeInTheDocument();

    expect(screen.getByText("carlos@devportal.com")).toBeInTheDocument();

    expect(screen.getByText("mariana@devportal.com")).toBeInTheDocument();
  });

  it("deve exibir as iniciais dos usuários", () => {
    renderTable();

    expect(screen.getByText("AS")).toBeInTheDocument();
    expect(screen.getByText("CS")).toBeInTheDocument();
    expect(screen.getByText("MC")).toBeInTheDocument();
  });

  it("deve exibir corretamente os status", () => {
    renderTable();

    const table = screen.getByRole("table", {
      name: "Tabela de usuários",
    });

    expect(within(table).getAllByText("Ativo")).toHaveLength(2);

    expect(within(table).getByText("Inativo")).toBeInTheDocument();
  });

  it("deve navegar para os detalhes pelo nome", () => {
    renderTable();

    const link = screen.getByRole("link", {
      name: "Ana Silva",
    });

    expect(link).toHaveAttribute("href", "/usuarios/1");

    fireEvent.click(link);

    expect(
      screen.getByRole("heading", {
        name: "Detalhes do usuário",
      }),
    ).toBeInTheDocument();
  });

  it("deve navegar para os detalhes pelo ícone", () => {
    renderTable();

    const link = screen.getByRole("link", {
      name: "Visualizar detalhes de Mariana Costa",
    });

    expect(link).toHaveAttribute("href", "/usuarios/3");

    fireEvent.click(link);

    expect(
      screen.getByRole("heading", {
        name: "Detalhes do usuário",
      }),
    ).toBeInTheDocument();
  });

  it("deve exibir a quantidade de usuários", () => {
    renderTable();

    expect(screen.getByText("Exibindo 3 usuários")).toBeInTheDocument();
  });

  it("deve utilizar o singular para apenas um usuário", () => {
    renderTable([testUsers[0]]);

    expect(screen.getByText("Exibindo 1 usuário")).toBeInTheDocument();
  });

  it("deve exibir o estado vazio quando não houver usuários", () => {
    renderTable([]);

    expect(screen.getByText("Nenhum usuário encontrado.")).toBeInTheDocument();

    expect(screen.getByText("Exibindo 0 usuários")).toBeInTheDocument();
  });
});
