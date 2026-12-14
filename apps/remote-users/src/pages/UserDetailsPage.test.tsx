import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it } from "vitest";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { MemoryRouter, Route, Routes } from "react-router-dom";

import { UsersProvider } from "../contexts/UsersProvider";

import UserDetailsPage from "./UserDetailsPage";
import UsersPage from "./UsersPage";
import NewUserPage from "./NewUserPage";

// Remove os componentes renderizados após cada teste.
afterEach(() => {
  cleanup();
});

/**
 * Renderiza as rotas simulando o módulo de usuários.
 *
 * O Provider permanece acima das rotas para preservar
 * os dados durante a navegação entre as páginas.
 */
function renderUserDetailsPage(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/usuarios/${id}`]}>
      <UsersProvider>
        <Routes>
          <Route path="/usuarios" element={<UsersPage />} />

          <Route path="/usuarios/novo" element={<NewUserPage />} />

          <Route path="/usuarios/:id" element={<UserDetailsPage />} />
        </Routes>
      </UsersProvider>
    </MemoryRouter>,
  );
}

describe("UserDetailsPage", () => {
  // Testes das informações cadastrais.

  it("deve exibir os dados de um usuário existente", () => {
    renderUserDetailsPage("1");

    expect(
      screen.getByRole("heading", {
        name: "Detalhes do usuário",
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Ana Silva",
        level: 2,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Ana Silva", {
        selector: "dd",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("ana@devportal.com")).toBeInTheDocument();

    expect(
      screen.getByText("1", {
        selector: "dd",
      }),
    ).toBeInTheDocument();
  });

  it("deve exibir as iniciais do usuário no avatar", () => {
    renderUserDetailsPage("1");

    const avatar = screen.getByText("AS");

    expect(avatar).toBeInTheDocument();

    // O avatar é decorativo, pois o nome
    // completo já está disponível na página.
    expect(avatar).toHaveAttribute("aria-hidden", "true");
  });

  it("deve exibir o status de um usuário ativo", () => {
    renderUserDetailsPage("1");

    // O status aparece no perfil e nas informações cadastrais.
    expect(screen.getAllByText("Ativo")).toHaveLength(2);

    expect(screen.queryByText("Inativo")).not.toBeInTheDocument();
  });

  it("deve exibir o status de um usuário inativo", () => {
    renderUserDetailsPage("3");

    expect(
      screen.getByRole("heading", {
        name: "Mariana Costa",
        level: 2,
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByText("Inativo")).toHaveLength(2);

    expect(screen.queryByText("Ativo")).not.toBeInTheDocument();
  });

  it("deve apresentar os títulos das informações cadastrais", () => {
    renderUserDetailsPage("1");

    expect(
      screen.getByRole("heading", {
        name: "Informações cadastrais",
        level: 3,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("Nome completo")).toBeInTheDocument();

    expect(screen.getByText("E-mail")).toBeInTheDocument();

    expect(screen.getByText("Identificador do usuário")).toBeInTheDocument();

    expect(screen.getByText("Situação cadastral")).toBeInTheDocument();
  });

  it("deve apresentar as informações de outro usuário", () => {
    renderUserDetailsPage("2");

    expect(
      screen.getByRole("heading", {
        name: "Carlos Souza",
        level: 2,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("carlos@devportal.com")).toBeInTheDocument();

    expect(
      screen.getByText("2", {
        selector: "dd",
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText("Ana Silva")).not.toBeInTheDocument();
  });

  // Testes do estado de usuário não encontrado.

  it("deve informar quando o usuário não existe", () => {
    renderUserDetailsPage("999");

    expect(
      screen.getByRole("heading", {
        name: "Usuário não encontrado",
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Não encontramos um usuário com esse identificador."),
    ).toBeInTheDocument();
  });

  it("deve exibir a indicação visual 404", () => {
    renderUserDetailsPage("999");

    expect(screen.getByText("404")).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Ir para lista de usuários",
      }),
    ).toBeInTheDocument();
  });

  it("deve apresentar a tela de usuário não encontrado para um identificador inválido", () => {
    renderUserDetailsPage("abc");

    expect(
      screen.getByRole("heading", {
        name: "Usuário não encontrado",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("404")).toBeInTheDocument();
  });

  // Testes de navegação.

  it("deve retornar à listagem ao clicar em voltar", () => {
    renderUserDetailsPage("1");

    fireEvent.click(
      screen.getByRole("link", {
        name: "Voltar para usuários",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Gerenciamento de Usuários",
      }),
    ).toBeInTheDocument();
  });

  it("deve retornar à listagem pelo botão principal da tela 404", () => {
    renderUserDetailsPage("999");

    fireEvent.click(
      screen.getByRole("link", {
        name: "Ir para lista de usuários",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Gerenciamento de Usuários",
      }),
    ).toBeInTheDocument();
  });

  it("deve retornar à listagem pelo link superior da tela 404", () => {
    renderUserDetailsPage("999");

    fireEvent.click(
      screen.getByRole("link", {
        name: "Voltar para usuários",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Gerenciamento de Usuários",
      }),
    ).toBeInTheDocument();
  });

  // Teste de integração com o estado compartilhado.

  it("deve consultar um usuário cadastrado durante a sessão", () => {
    renderUserDetailsPage("novo");

    fireEvent.change(
      screen.getByRole("textbox", {
        name: "Nome",
      }),
      {
        target: {
          value: "João Oliveira",
        },
      },
    );

    fireEvent.change(
      screen.getByRole("textbox", {
        name: "E-mail",
      }),
      {
        target: {
          value: "joao@devportal.com",
        },
      },
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Cadastrar",
      }),
    );

    // Confirma que o cadastro retornou à listagem.
    expect(
      screen.getByRole("heading", {
        name: "Gerenciamento de Usuários",
      }),
    ).toBeInTheDocument();

    // Localiza o usuário independentemente da paginação.
    fireEvent.change(
      screen.getByRole("searchbox", {
        name: "Buscar usuários",
      }),
      {
        target: { value: "joao@devportal.com" },
      },
    );

    // Acessa os detalhes do usuário recém-cadastrado.
    fireEvent.click(
      screen.getByRole("link", {
        name: "João Oliveira",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "João Oliveira",
        level: 2,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("joao@devportal.com")).toBeInTheDocument();

    expect(screen.getByText("JO")).toBeInTheDocument();

    expect(screen.getAllByText("Ativo")).toHaveLength(2);
  });
});
