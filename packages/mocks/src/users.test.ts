import { describe, expect, it } from "vitest";

import { getMockUsers } from "./users";

describe("Base compartilhada de usuários", () => {
  it("deve disponibilizar oito usuários", () => {
    expect(getMockUsers()).toHaveLength(8);
  });

  it("deve disponibilizar seis usuários ativos", () => {
    const active = getMockUsers().filter((user) => user.status === "active");

    expect(active).toHaveLength(6);
  });

  it("deve disponibilizar dois usuários inativos", () => {
    const inactive = getMockUsers().filter(
      (user) => user.status === "inactive",
    );

    expect(inactive).toHaveLength(2);
  });

  it("deve possuir identificadores únicos", () => {
    const users = getMockUsers();

    const ids = new Set(users.map((user) => user.id));

    expect(ids.size).toBe(users.length);
  });

  it("deve possuir e-mails únicos", () => {
    const users = getMockUsers();

    const emails = new Set(users.map((user) => user.email));

    expect(emails.size).toBe(users.length);
  });

  it("deve possuir datas no formato ISO", () => {
    const users = getMockUsers();

    users.forEach((user) => {
      expect(user.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  it("deve retornar uma nova lista a cada chamada", () => {
    const first = getMockUsers();
    const second = getMockUsers();

    expect(first).not.toBe(second);
    expect(first).toEqual(second);
  });

  it("deve retornar cópias independentes dos registros", () => {
    const first = getMockUsers();

    first[0].name = "Nome alterado";
    first[0].status = "inactive";

    const second = getMockUsers();

    expect(second[0].name).toBe("Ana Silva");
    expect(second[0].status).toBe("active");
  });

  it("não deve alterar a base ao remover registros", () => {
    const users = getMockUsers();

    users.pop();

    expect(users).toHaveLength(7);
    expect(getMockUsers()).toHaveLength(8);
  });
});
