import type { User } from "../mocks/users";

export type UsersAction = {
  type: "ADD_USER";
  payload: User;
};

export function usersReducer(state: User[], action: UsersAction): User[] {
  switch (action.type) {
    case "ADD_USER":
      return [...state, action.payload];

    default:
      return state;
  }
}
