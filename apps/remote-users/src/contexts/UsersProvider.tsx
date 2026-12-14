import { useCallback, useMemo, useReducer, type ReactNode } from "react";

import { UsersContext, type UsersContextType } from "./UsersContext";

import { mockUsers, type User } from "../mocks/users";

import { usersReducer } from "../reducers/usersReducer";

interface UsersProviderProps {
  children: ReactNode;
}

/**
 * Centraliza e disponibiliza o estado dos usuários.
 */
export function UsersProvider({ children }: UsersProviderProps) {
  /**
   * Inicializa cada instância do Provider
   * com uma cópia independente dos dados.
   */
  const [users, dispatch] = useReducer(
    usersReducer,
    mockUsers,
    (initialUsers) => initialUsers.map((user) => ({ ...user })),
  );

  const addUser = useCallback((user: User) => {
    dispatch({
      type: "ADD_USER",
      payload: user,
    });
  }, []);

  const value = useMemo<UsersContextType>(
    () => ({
      users,
      addUser,
    }),
    [users, addUser],
  );

  return (
    <UsersContext.Provider value={value}>{children}</UsersContext.Provider>
  );
}
