import { UserEntities } from "../../domain/entities/user/UserEntities";

export const SET_USER = "SET_USER";
export const SET_USERS = "SET_USERS";
export const ADD_USER = "ADD_USER";
export const UPDATE_USER = "UPDATE_USER";
export const DELETE_USER = "DELETE_USER";

interface SetUserAction {
  type: typeof SET_USER;
  payload: UserEntities;
}

interface SetUsersAction {
  type: typeof SET_USERS;
  payload: UserEntities[];
}

interface AddUserAction {
  type: typeof ADD_USER;
  payload: UserEntities;
}

interface UpdateUserAction {
  type: typeof UPDATE_USER;
  payload: UserEntities;
}

interface DeleteUserAction {
  type: typeof DELETE_USER;
  payload: number; // User ID
}

export type UserActionTypes =
  | SetUserAction
  | SetUsersAction
  | AddUserAction
  | UpdateUserAction
  | DeleteUserAction;

export const setUsers = (users: UserEntities[]): UserActionTypes => ({
  type: SET_USERS,
  payload: users,
});

export const addUser = (user: UserEntities): UserActionTypes => ({
  type: ADD_USER,
  payload: user,
});

export const updateUser = (user: UserEntities): UserActionTypes => ({
  type: UPDATE_USER,
  payload: user,
});

export const deleteUser = (id: number): UserActionTypes => ({
  type: DELETE_USER,
  payload: id,
});
