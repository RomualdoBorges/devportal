import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it } from "vitest";

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import { MemoryRouter, Route, Routes } from "react-router-dom";

import { UsersProvider } from "../contexts/UsersProvider";

import NewUserPage from "./NewUserPage";
import UsersPage from "./UsersPage";

// Limpa o DOM depois de cada teste.
afterEach(() => {
  cleanup();
});

/**
 * Simula as rotas do Remote Users.
 *
 * O Provider fica acima das rotas para preservar
 * o estado durante a navegação entre cadastro e listagem.
 */
function renderNewUserPage() {
  return render(
    <MemoryRouter initialEntries={["/usuarios/novo"]}>
      <UsersProvider>
        <Routes>
          <Route path="/usuarios" element={<UsersPage />} />

          <Route path="/usuarios/novo" element={<NewUserPage />} />
        </Routes>
      </UsersProvider>
    </MemoryRouter>,
  );
}

/**
 * Preenche os campos do formulário.
 *
 * Centraliza as interações utilizadas
 * em diferentes cenários de teste.
 */
function fillForm(name: string, email: string) {
  fireEvent.change(screen.getByRole("textbox", { name: "Nome" }), {
    target: { value: name },
  });

  fireEvent.change(screen.getByRole("textbox", { name: "E-mail" }), {
    target: { value: email },
  });
}

/**
 * Envia o formulário de cadastro.
 */
function submitForm() {
  fireEvent.click(
    screen.getByRole("button", {
      name: "Cadastrar",
    }),
  );
}


/**
 * Localiza o usuário cadastrado independentemente da paginação.
 */
function searchRegisteredUser() {
  fireEvent.change(
    screen.getByRole("searchbox", {
      name: "Buscar usuários",
    }),
    {
      target: { value: "joao@devportal.com" },
    },
  );
}

describe("NewUserPage", () => {
  // Testes de funcionamento básico.

  it("deve exibir os campos do formulário", () => {
    renderNewUserPage();

    expect(
      screen.getByRole("heading", {
        name: "Cadastrar usuário",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("textbox", {
        name: "Nome",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("textbox", {
        name: "E-mail",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Cadastrar",
      }),
    ).toBeInTheDocument();
  });

  it("deve cadastrar um novo usuário no estado compartilhado", () => {
    renderNewUserPage();

    fillForm("João Oliveira", "joao@devportal.com");

    submitForm();

    searchRegisteredUser();

    expect(screen.getByText("João Oliveira")).toBeInTheDocument();

    expect(screen.getByText("joao@devportal.com")).toBeInTheDocument();
  });

  it("deve retornar à listagem após cadastrar", () => {
    renderNewUserPage();

    fillForm("Lucas Almeida", "lucas@devportal.com");

    submitForm();

    expect(
      screen.getByRole("heading", {
        name: "Gerenciamento de Usuários",
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: "Cadastrar",
      }),
    ).not.toBeInTheDocument();
  });

  // Testes de validação do formulário.

  it("deve apresentar erros quando os campos obrigatórios estiverem vazios", () => {
    renderNewUserPage();

    submitForm();

    expect(screen.getByText("Informe o nome do usuário.")).toBeInTheDocument();

    expect(
      screen.getByText("Informe o e-mail do usuário."),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("textbox", {
        name: "Nome",
      }),
    ).toHaveAttribute("aria-invalid", "true");

    expect(
      screen.getByRole("textbox", {
        name: "E-mail",
      }),
    ).toHaveAttribute("aria-invalid", "true");
  });

  it("deve rejeitar um nome com menos de três caracteres", () => {
    renderNewUserPage();

    fillForm("Jo", "joao@devportal.com");

    submitForm();

    expect(
      screen.getByText("O nome deve ter pelo menos 3 caracteres."),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Cadastrar usuário",
      }),
    ).toBeInTheDocument();
  });

  it("deve rejeitar um e-mail inválido", () => {
    renderNewUserPage();

    fillForm("João Oliveira", "email-invalido");

    submitForm();

    expect(screen.getByText("Informe um e-mail válido.")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Cadastrar usuário",
      }),
    ).toBeInTheDocument();
  });

  it("deve rejeitar um e-mail já cadastrado", () => {
    renderNewUserPage();

    fillForm("Outro usuário", "ana@devportal.com");

    submitForm();

    expect(
      screen.getByText("Este e-mail já está cadastrado."),
    ).toBeInTheDocument();
  });

  it("deve rejeitar um e-mail duplicado em maiúsculas", () => {
    renderNewUserPage();

    fillForm("Outro usuário", "ANA@DEVPORTAL.COM");

    submitForm();

    expect(
      screen.getByText("Este e-mail já está cadastrado."),
    ).toBeInTheDocument();
  });

  it("deve remover as mensagens de erro após corrigir os campos", () => {
    renderNewUserPage();

    submitForm();

    expect(screen.getByText("Informe o nome do usuário.")).toBeInTheDocument();

    expect(
      screen.getByText("Informe o e-mail do usuário."),
    ).toBeInTheDocument();

    fillForm("João Oliveira", "joao@devportal.com");

    expect(
      screen.queryByText("Informe o nome do usuário."),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText("Informe o e-mail do usuário."),
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("textbox", {
        name: "Nome",
      }),
    ).not.toHaveAttribute("aria-invalid", "true");

    expect(
      screen.getByRole("textbox", {
        name: "E-mail",
      }),
    ).not.toHaveAttribute("aria-invalid", "true");
  });

  // Testes de normalização e navegação.

  it("deve normalizar o nome e o e-mail antes de cadastrar", () => {
    renderNewUserPage();

    fillForm("  João Oliveira  ", "JOAO@DEVPORTAL.COM");

    submitForm();

    searchRegisteredUser();

    const userLink = screen.getByRole("link", {
      name: "João Oliveira",
    });

    expect(userLink.textContent).toBe("João Oliveira");

    expect(screen.getByText("joao@devportal.com")).toBeInTheDocument();

    expect(screen.queryByText("JOAO@DEVPORTAL.COM")).not.toBeInTheDocument();
  });

  it("deve cancelar o cadastro sem adicionar um usuário", () => {
    renderNewUserPage();

    fillForm("João Oliveira", "joao@devportal.com");

    fireEvent.click(
      screen.getByRole("link", {
        name: "Cancelar",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Gerenciamento de Usuários",
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText("João Oliveira")).not.toBeInTheDocument();

    expect(screen.queryByText("joao@devportal.com")).not.toBeInTheDocument();

    expect(
      screen.queryByText("Usuário cadastrado com sucesso!"),
    ).not.toBeInTheDocument();
  });

  // Testes de integração da notificação de sucesso.

  it("deve apresentar a notificação após um cadastro válido", () => {
    renderNewUserPage();

    fillForm("João Oliveira", "joao@devportal.com");

    submitForm();

    expect(screen.getByRole("alert")).toBeInTheDocument();

    expect(
      screen.getByText("Usuário cadastrado com sucesso!"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("João Oliveira foi adicionado à plataforma."),
    ).toBeInTheDocument();
  });

  it("deve permitir fechar a notificação de sucesso", async () => {
    renderNewUserPage();

    fillForm("João Oliveira", "joao@devportal.com");

    submitForm();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Fechar notificação",
      }),
    );

    // Aguarda o término da animação de saída do MUI.
    await waitFor(() => {
      expect(
        screen.queryByText("Usuário cadastrado com sucesso!"),
      ).not.toBeInTheDocument();
    });

    // O usuário deve continuar cadastrado.
    searchRegisteredUser();

    expect(screen.getByText("João Oliveira")).toBeInTheDocument();
  });

  it("não deve apresentar uma notificação de sucesso em um cadastro inválido", () => {
    renderNewUserPage();

    fillForm("Outro usuário", "ana@devportal.com");

    submitForm();

    expect(
      screen.getByText("Este e-mail já está cadastrado."),
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Usuário cadastrado com sucesso!"),
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Cadastrar usuário",
      }),
    ).toBeInTheDocument();

    // Retorna à listagem para verificar que
    // o cadastro inválido não alterou os usuários.
    fireEvent.click(
      screen.getByRole("link", {
        name: "Cancelar",
      }),
    );

    expect(screen.queryByText("Outro usuário")).not.toBeInTheDocument();
  });
});
