/**
 * Status padronizados dos usuários do DevPortal.
 */
export type UserStatus = "active" | "inactive";

/**
 * Estrutura dos usuários da base compartilhada.
 */
export interface MockUser {
  id: number;
  name: string;
  email: string;
  status: UserStatus;
  createdAt: string;
}

/**
 * Base inicial de dados simulados.
 *
 * Utilizada pelos microfrontends de usuários,
 * indicadores e relatórios.
 */
const initialUsers: ReadonlyArray<Readonly<MockUser>> = [
  {
    id: 1,
    name: "Ana Silva",
    email: "ana@devportal.com",
    status: "active",
    createdAt: "2026-01-15",
  },
  {
    id: 2,
    name: "Carlos Souza",
    email: "carlos@devportal.com",
    status: "active",
    createdAt: "2026-02-10",
  },
  {
    id: 3,
    name: "Mariana Costa",
    email: "mariana@devportal.com",
    status: "inactive",
    createdAt: "2026-03-05",
  },
  {
    id: 4,
    name: "Pedro Santos",
    email: "pedro@devportal.com",
    status: "active",
    createdAt: "2026-04-20",
  },
  {
    id: 5,
    name: "Juliana Oliveira",
    email: "juliana@devportal.com",
    status: "active",
    createdAt: "2026-05-12",
  },
  {
    id: 6,
    name: "Rafael Lima",
    email: "rafael@devportal.com",
    status: "inactive",
    createdAt: "2026-06-08",
  },
  {
    id: 7,
    name: "Fernanda Alves",
    email: "fernanda@devportal.com",
    status: "active",
    createdAt: "2026-07-22",
  },
  {
    id: 8,
    name: "Bruno Ferreira",
    email: "bruno@devportal.com",
    status: "active",
    createdAt: "2026-08-14",
  },
];

/**
 * Retorna uma cópia independente da base inicial.
 *
 * Evita que alterações realizadas por um consumidor
 * modifiquem os registros utilizados pelos demais.
 */
export function getMockUsers(): MockUser[] {
  return initialUsers.map((user) => ({ ...user }));
}
