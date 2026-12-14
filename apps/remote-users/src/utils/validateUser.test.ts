import { describe, expect, it } from "vitest";

import { validateUser } from "./validateUser";

import { mockUsers } from "../mocks/users";

describe("validateUser", () => {
  it("deve aceitar dados válidos", () => {
    const errors = validateUser(
      {
        name: "João Oliveira",
        email: "joao@devportal.com",
      },
      mockUsers,
    );

    expect(errors).toEqual({});
  });

  it("deve rejeitar um nome vazio", () => {
    const errors = validateUser(
      {
        name: "",
        email: "joao@devportal.com",
      },
      mockUsers,
    );

    expect(errors.name).toBe("Informe o nome do usuário.");
  });

  it("deve rejeitar um nome contendo apenas espaços", () => {
    const errors = validateUser(
      {
        name: "   ",
        email: "joao@devportal.com",
      },
      mockUsers,
    );

    expect(errors.name).toBe("Informe o nome do usuário.");
  });

  it("deve rejeitar um nome com menos de três caracteres", () => {
    const errors = validateUser(
      {
        name: "Jo",
        email: "joao@devportal.com",
      },
      mockUsers,
    );

    expect(errors.name).toBe("O nome deve ter pelo menos 3 caracteres.");
  });

  it("deve aceitar um nome com três caracteres", () => {
    const errors = validateUser(
      {
        name: "Rui",
        email: "rui@devportal.com",
      },
      mockUsers,
    );

    expect(errors.name).toBeUndefined();
  });

  it("deve rejeitar um e-mail vazio", () => {
    const errors = validateUser(
      {
        name: "João Oliveira",
        email: "",
      },
      mockUsers,
    );

    expect(errors.email).toBe("Informe o e-mail do usuário.");
  });

  it("deve rejeitar um e-mail contendo apenas espaços", () => {
    const errors = validateUser(
      {
        name: "João Oliveira",
        email: "   ",
      },
      mockUsers,
    );

    expect(errors.email).toBe("Informe o e-mail do usuário.");
  });

  it("deve rejeitar um e-mail inválido", () => {
    const errors = validateUser(
      {
        name: "João Oliveira",
        email: "joao",
      },
      mockUsers,
    );

    expect(errors.email).toBe("Informe um e-mail válido.");
  });

  it("deve rejeitar um e-mail sem domínio válido", () => {
    const errors = validateUser(
      {
        name: "João Oliveira",
        email: "joao@devportal",
      },
      mockUsers,
    );

    expect(errors.email).toBe("Informe um e-mail válido.");
  });

  it("deve rejeitar um e-mail duplicado", () => {
    const errors = validateUser(
      {
        name: "Outro usuário",
        email: "ana@devportal.com",
      },
      mockUsers,
    );

    expect(errors.email).toBe("Este e-mail já está cadastrado.");
  });

  it("deve identificar e-mails duplicados em maiúsculas", () => {
    const errors = validateUser(
      {
        name: "Outro usuário",
        email: "ANA@DEVPORTAL.COM",
      },
      mockUsers,
    );

    expect(errors.email).toBe("Este e-mail já está cadastrado.");
  });

  it("deve identificar e-mails duplicados com espaços", () => {
    const errors = validateUser(
      {
        name: "Outro usuário",
        email: "  ana@devportal.com  ",
      },
      mockUsers,
    );

    expect(errors.email).toBe("Este e-mail já está cadastrado.");
  });

  it("deve aceitar dados válidos com espaços nas extremidades", () => {
    const errors = validateUser(
      {
        name: "  João Oliveira  ",
        email: "  joao@devportal.com  ",
      },
      mockUsers,
    );

    expect(errors).toEqual({});
  });

  it("deve retornar os erros dos dois campos inválidos", () => {
    const errors = validateUser(
      {
        name: "",
        email: "",
      },
      mockUsers,
    );

    expect(errors).toEqual({
      name: "Informe o nome do usuário.",
      email: "Informe o e-mail do usuário.",
    });
  });

  it("deve aceitar um cadastro quando não existem usuários", () => {
    const errors = validateUser(
      {
        name: "João Oliveira",
        email: "joao@devportal.com",
      },
      [],
    );

    expect(errors).toEqual({});
  });
});
