import { createContext } from "react";

import type { User } from "../mocks/users";

/**
 * Define os dados e as funções disponibilizados
 * pelo contexto de usuários.
 */
export interface UsersContextType {
  users: User[];
  addUser: (user: User) => void;
}

/**
 * Contexto responsável pelo compartilhamento
 * do estado de usuários.
 *
 * O valor inicial é undefined, pois o Provider
 * será responsável por fornecer os dados.
 */
export const UsersContext = createContext<UsersContextType | undefined>(
  undefined,
);
