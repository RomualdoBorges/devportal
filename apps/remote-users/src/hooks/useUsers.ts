import { useContext } from "react";

import { UsersContext } from "../contexts/UsersContext";

/**
 * Hook personalizado para acessar o contexto
 * compartilhado de usuários.
 *
 * Centraliza o acesso ao contexto e garante
 * que seja utilizado dentro do UsersProvider.
 */
export function useUsers() {
  const context = useContext(UsersContext);

  // Impede a utilização do hook fora do Provider.
  if (!context) {
    throw new Error("useUsers deve ser utilizado dentro de UsersProvider");
  }

  return context;
}
