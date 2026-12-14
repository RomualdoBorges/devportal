import type { User } from "../mocks/users";

export interface UserFormData {
  name: string;
  email: string;
}

export interface UserFormErrors {
  name?: string;
  email?: string;
}

/**
 * Valida os dados de um novo usuário.
 *
 * A função não modifica o estado da aplicação.
 * Apenas retorna os erros encontrados.
 */
export function validateUser(
  data: UserFormData,
  users: User[],
): UserFormErrors {
  const errors: UserFormErrors = {};

  const name = data.name.trim();
  const email = data.email.trim().toLowerCase();

  if (!name) {
    errors.name = "Informe o nome do usuário.";
  } else if (name.length < 3) {
    errors.name = "O nome deve ter pelo menos 3 caracteres.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    errors.email = "Informe o e-mail do usuário.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Informe um e-mail válido.";
  } else {
    const emailExists = users.some(
      (user) => user.email.trim().toLowerCase() === email,
    );

    if (emailExists) {
      errors.email = "Este e-mail já está cadastrado.";
    }
  }

  return errors;
}
