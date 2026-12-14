import { afterEach, describe, expect, it } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";

import { UsersProvider } from "../contexts/UsersProvider";
import { useUsers } from "../hooks/useUsers";

import UsersOverview from "./UsersOverview";

// Componente auxiliar para simular novos cadastros.
function TestComponent() {
  const { addUser } = useUsers();

  return (
    <>
      <UsersOverview />

      <button
        onClick={() =>
          addUser({
            id: 99,
            name: "João Oliveira",
            email: "joao@devportal.com",
            status: "active",
          })
        }>
        Adicionar usuário ativo
      </button>

      <button
        onClick={() =>
          addUser({
            id: 100,
            name: "Lucas Almeida",
            email: "lucas@devportal.com",
            status: "inactive",
          })
        }>
        Adicionar usuário inativo
      </button>
    </>
  );
}

// Garante o isolamento entre os testes.
afterEach(() => {
  cleanup();
});

// Renderiza os indicadores dentro do contexto.
function renderOverview() {
  return render(
    <UsersProvider>
      <TestComponent />
    </UsersProvider>,
  );
}

// Localiza o valor de um indicador pelo título.
function expectIndicator(title: string, value: number) {
  const indicator = screen.getByText(title).parentElement;

  if (!indicator) {
    throw new Error(`Indicador não encontrado: ${title}`);
  }

  expect(
    within(indicator).getByText(value.toLocaleString("pt-BR")),
  ).toBeTruthy();
}

describe("UsersOverview", () => {
  it("deve exibir o total de usuários cadastrados", () => {
    renderOverview();

    expectIndicator("Total de usuários", 8);
  });

  it("deve exibir a quantidade de usuários ativos", () => {
    renderOverview();

    expectIndicator("Usuários ativos", 6);
  });

  it("deve exibir a quantidade de usuários inativos", () => {
    renderOverview();

    expectIndicator("Usuários inativos", 2);
  });

  it("deve atualizar os indicadores ao adicionar um usuário ativo", () => {
    renderOverview();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Adicionar usuário ativo",
      }),
    );

    expectIndicator("Total de usuários", 9);
    expectIndicator("Usuários ativos", 7);
    expectIndicator("Usuários inativos", 2);
  });

  it("deve atualizar os indicadores ao adicionar um usuário inativo", () => {
    renderOverview();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Adicionar usuário inativo",
      }),
    );

    expectIndicator("Total de usuários", 9);
    expectIndicator("Usuários ativos", 6);
    expectIndicator("Usuários inativos", 3);
  });
});
