import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { UsersProvider } from "../contexts/UsersProvider";
import UsersPage from "./UsersPage";

afterEach(() => {
  cleanup();
});

function renderUsersPage() {
  return render(
    <MemoryRouter initialEntries={["/usuarios"]}>
      <UsersProvider>
        <UsersPage />
      </UsersProvider>
    </MemoryRouter>,
  );
}

describe("UsersPage", () => {
  it("deve exibir o título e os três primeiros nomes da base inicial", () => {
    renderUsersPage();

    expect(
      screen.getByRole("heading", {
        name: "Gerenciamento de Usuários",
      }),
    ).toBeTruthy();

    expect(screen.getByText("Ana Silva")).toBeTruthy();
    expect(screen.getByText("Carlos Souza")).toBeTruthy();
    expect(screen.getByText("Mariana Costa")).toBeTruthy();
  });

  it("deve filtrar usuários pelo nome", () => {
    renderUsersPage();

    const searchInput = screen.getByRole("searchbox", {
      name: "Buscar usuários",
    });

    // Pesquisa pelo nome completo para evitar
    // correspondências parciais com outros usuários.
    fireEvent.change(searchInput, {
      target: { value: "Ana Silva" },
    });

    expect(screen.getByText("Ana Silva")).toBeTruthy();
    expect(screen.queryByText("Carlos Souza")).toBeNull();
    expect(screen.queryByText("Mariana Costa")).toBeNull();
  });

  it("deve filtrar usuários pelo e-mail", () => {
    renderUsersPage();

    const searchInput = screen.getByRole("searchbox", {
      name: "Buscar usuários",
    });

    fireEvent.change(searchInput, {
      target: { value: "carlos@devportal.com" },
    });

    expect(screen.getByText("Carlos Souza")).toBeTruthy();
    expect(screen.queryByText("Ana Silva")).toBeNull();
    expect(screen.queryByText("Mariana Costa")).toBeNull();
  });

  it("deve voltar a exibir Ana, Carlos e Mariana ao limpar a busca", () => {
    renderUsersPage();

    const searchInput = screen.getByRole("searchbox", {
      name: "Buscar usuários",
    });

    fireEvent.change(searchInput, {
      target: { value: "Ana" },
    });

    expect(screen.queryByText("Carlos Souza")).toBeNull();

    fireEvent.change(searchInput, {
      target: { value: "" },
    });

    expect(screen.getByText("Ana Silva")).toBeTruthy();
    expect(screen.getByText("Carlos Souza")).toBeTruthy();
    expect(screen.getByText("Mariana Costa")).toBeTruthy();
  });
});
