import { getMockUsers } from "@devportal/mocks";

export type UserStatus = "Ativo" | "Inativo";

export interface UserReport {
  id: number;
  name: string;
  email: string;
  status: UserStatus;
  createdAt: string;
}

/**
 * Adapta os usuários da base compartilhada
 * para o formato utilizado nos relatórios.
 *
 * Mantém os status em português para apresentação,
 * filtragem e exportação CSV.
 */
export const userReports: UserReport[] = getMockUsers().map((user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  status: user.status === "active" ? "Ativo" : "Inativo",
  createdAt: user.createdAt,
}));
