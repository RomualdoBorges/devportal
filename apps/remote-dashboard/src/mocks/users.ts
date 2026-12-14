import { getMockUsers } from "@devportal/mocks";

/**
 * Estrutura utilizada nos indicadores do Dashboard.
 */
export interface DashboardUser {
  id: number;
  name: string;
  active: boolean;
}

/**
 * Adapta a base compartilhada para os indicadores.
 */
export const mockUsers: DashboardUser[] = getMockUsers().map((user) => ({
  id: user.id,
  name: user.name,
  active: user.status === "active",
}));
