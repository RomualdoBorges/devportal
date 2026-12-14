import { getMockUsers, type MockUser, type UserStatus } from "@devportal/mocks";

export type { UserStatus };

/**
 * Representa um usuário no módulo de gerenciamento.
 *
 * Preserva o contrato utilizado pelo contexto,
 * reducer e formulário de cadastro.
 */
export type User = Pick<MockUser, "id" | "name" | "email" | "status">;

/**
 * Converte a base compartilhada para o formato
 * utilizado pelo Remote Users.
 */
export const mockUsers: User[] = getMockUsers().map(
  ({ id, name, email, status }) => ({
    id,
    name,
    email,
    status,
  }),
);
