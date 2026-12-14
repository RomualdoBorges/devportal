import { describe, expect, it } from "vitest";
import { usersReducer } from "./usersReducer";
import type { User } from "../mocks/users";

describe("usersReducer", () => {
  it("deve adicionar um novo usuário ao estado", () => {
    const initialState: User[] = [
      {
        id: 1,
        name: "Ana Silva",
        email: "ana@devportal.com",
        status: "active",
      },
    ];

    const newUser: User = {
      id: 2,
      name: "Carlos Souza",
      email: "carlos@devportal.com",
      status: "active",
    };

    const newState = usersReducer(initialState, {
      type: "ADD_USER",
      payload: newUser,
    });

    expect(newState).toHaveLength(2);
    expect(newState[1]).toEqual(newUser);

    expect(initialState).toHaveLength(1);
  });

  it("deve preservar os usuários existentes ao adicionar outro", () => {
    const initialState: User[] = [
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
    ];

    const newUser: User = {
      id: 3,
      name: "Mariana Costa",
      email: "mariana@devportal.com",
      status: "inactive",
    };

    const newState = usersReducer(initialState, {
      type: "ADD_USER",
      payload: newUser,
    });

    expect(newState).toEqual([...initialState, newUser]);
  });

  it("deve retornar um novo array sem alterar o estado original", () => {
    const initialState: User[] = [
      {
        id: 1,
        name: "Ana Silva",
        email: "ana@devportal.com",
        status: "active",
      },
    ];

    const newUser: User = {
      id: 2,
      name: "Carlos Souza",
      email: "carlos@devportal.com",
      status: "active",
    };

    const newState = usersReducer(initialState, {
      type: "ADD_USER",
      payload: newUser,
    });

    expect(newState).not.toBe(initialState);

    expect(initialState).toEqual([
      {
        id: 1,
        name: "Ana Silva",
        email: "ana@devportal.com",
        status: "active",
      },
    ]);
  });

  it("deve retornar o estado original para uma ação desconhecida", () => {
    const initialState: User[] = [
      {
        id: 1,
        name: "Ana Silva",
        email: "ana@devportal.com",
        status: "active",
      },
    ];

    // Simula uma ação desconhecida em tempo de execução.
    const unknownAction = {
      type: "UNKNOWN_ACTION",
    } as unknown as Parameters<typeof usersReducer>[1];

    const newState = usersReducer(initialState, unknownAction);

    expect(newState).toBe(initialState);
  });
});
