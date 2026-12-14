import { useCallback, useMemo, useReducer, type ReactNode } from "react";

import { UsersContext, type UsersContextType } from "./UsersContext";

import { mockUsers, type User } from "../mocks/users";
import { usersReducer } from "../reducers/usersReducer";

/**
 * Propriedades do Provider de usuários.
 */
interface UsersProviderProps {
  children: ReactNode;
}

/**
 * Componente responsável por centralizar
 * e disponibilizar o estado dos usuários.
 */
export function UsersProvider({ children }: UsersProviderProps) {
  // Inicializa o reducer com os usuários simulados.
  const [users, dispatch] = useReducer(usersReducer, mockUsers);

  // Memoriza a função de cadastro entre renderizações.
  const addUser = useCallback((user: User) => {
    dispatch({
      type: "ADD_USER",
      payload: user,
    });
  }, []);

  // Mantém a referência do valor do contexto
  // enquanto suas dependências não forem alteradas.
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
