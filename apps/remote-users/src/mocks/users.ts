/**
 * Define os possíveis status de um usuário.
 */
export type UserStatus = "active" | "inactive";

/**
 * Representa um usuário do portal.
 *
 * O tipo é compartilhado pelas páginas de listagem,
 * cadastro e detalhes do microfrontend.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  status: UserStatus;
}

/**
 * Dados simulados utilizados pelo Remote Users.
 *
 * Os usuários são mantidos no estado compartilhado,
 * sem comunicação com uma API externa.
 */
export const mockUsers: User[] = [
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
