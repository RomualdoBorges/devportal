
/**
 * Status disponíveis para os usuários
 * exibidos nos relatórios.
 */
export type UserStatus = "Ativo" | "Inativo";

/**
 * Estrutura de um registro do relatório.
 */
export interface UserReport {
  id: number;
  name: string;
  email: string;
  status: UserStatus;
  createdAt: string;
}

/**
 * Dados simulados para o Remote Reports.
 *
 * As datas utilizam o formato ISO (YYYY-MM-DD)
 * para facilitar filtros e ordenação.
 *
 * Futuramente, estes dados poderão ser
 * substituídos por uma API.
 */
export const userReports: UserReport[] = [
  {
    id: 1,
    name: "Ana Silva",
    email: "ana@devportal.com",
    status: "Ativo",
    createdAt: "2026-01-15",
  },
  {
    id: 2,
    name: "Carlos Souza",
    email: "carlos@devportal.com",
    status: "Ativo",
    createdAt: "2026-02-10",
  },
  {
    id: 3,
    name: "Mariana Costa",
    email: "mariana@devportal.com",
    status: "Inativo",
    createdAt: "2026-03-05",
  },
  {
    id: 4,
    name: "Pedro Santos",
    email: "pedro@devportal.com",
    status: "Ativo",
    createdAt: "2026-04-20",
  },
  {
    id: 5,
    name: "Juliana Oliveira",
    email: "juliana@devportal.com",
    status: "Ativo",
    createdAt: "2026-05-12",
  },
  {
    id: 6,
    name: "Rafael Lima",
    email: "rafael@devportal.com",
    status: "Inativo",
    createdAt: "2026-06-08",
  },
  {
    id: 7,
    name: "Fernanda Alves",
    email: "fernanda@devportal.com",
    status: "Ativo",
    createdAt: "2026-07-22",
  },
  {
    id: 8,
    name: "Bruno Ferreira",
    email: "bruno@devportal.com",
    status: "Ativo",
    createdAt: "2026-08-14",
  },
];
