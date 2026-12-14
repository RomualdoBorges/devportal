import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { UsersProvider } from "./UsersProvider";
import { useUsers } from "../hooks/useUsers";

// Componente auxiliar que consome o contexto.
function TestComponent() {
  const { users, addUser } = useUsers();

  function handleAddUser() {
    addUser({
      id: 99,
      name: "Usuário Teste",
      email: "teste@devportal.com",
      status: "active",
    });
  }

  return (
    <div>
      <span data-testid="users-count">{users.length}</span>

      <button onClick={handleAddUser}>Adicionar usuário</button>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span data-testid={`user-status-${user.id}`}>{user.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Garante o isolamento entre os testes.
afterEach(() => {
  cleanup();
});

describe("UsersContext", () => {
  it("deve disponibilizar os usuários iniciais", () => {
    render(
      <UsersProvider>
        <TestComponent />
      </UsersProvider>,
    );

    expect(screen.getByTestId("users-count").textContent).toBe("3");

    expect(screen.getByText("Ana Silva")).toBeTruthy();
    expect(screen.getByText("Carlos Souza")).toBeTruthy();
    expect(screen.getByText("Mariana Costa")).toBeTruthy();
  });

  it("deve atualizar o estado ao adicionar um usuário", () => {
    render(
      <UsersProvider>
        <TestComponent />
      </UsersProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Adicionar usuário" }));

    expect(screen.getByTestId("users-count").textContent).toBe("4");

    expect(screen.getByText("Usuário Teste")).toBeTruthy();

    // Confirma que o status informado foi armazenado.
    expect(screen.getByTestId("user-status-99").textContent).toBe("active");
  });

  it("deve disponibilizar o status dos usuários iniciais", () => {
    render(
      <UsersProvider>
        <TestComponent />
      </UsersProvider>,
    );

    expect(screen.getByTestId("user-status-1").textContent).toBe("active");

    expect(screen.getByTestId("user-status-2").textContent).toBe("active");

    expect(screen.getByTestId("user-status-3").textContent).toBe("inactive");
  });
});
