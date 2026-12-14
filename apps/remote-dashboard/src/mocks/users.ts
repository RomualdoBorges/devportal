/**
 * Dados simulados utilizados nos indicadores.
 */
export interface DashboardUser {
  id: number;
  name: string;
  active: boolean;
}

export const mockUsers: DashboardUser[] = [
  { id: 1, name: "Ana Silva", active: true },
  { id: 2, name: "Carlos Souza", active: true },
  { id: 3, name: "Mariana Costa", active: false },
  { id: 4, name: "Pedro Santos", active: true },
];
