import { AuthEntities } from "../../domain/entities/auth/AuthEntities";
import { RoleSidebarEntities } from "../../domain/entities/user/RoleSidebarEntities";
import { RoleUserEntities } from "../../domain/entities/user/RoleUserEntities";

export const LOGIN_REQUEST = "LOGIN_REQUEST";
export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const LOGIN_FAILURE = "LOGIN_FAILURE";
export const UPDATE_ACTIVE_ROLE = "UPDATE_ACTIVE_ROLE";
export const UPDATE_ROLES = "UPDATE_ROLES";
export const UPDATE_PERMISSIONS = "UPDATE_PERMISSIONS";

interface LoginRequestAction {
  type: typeof LOGIN_REQUEST;
}
interface LoginSuccessAction {
  type: typeof LOGIN_SUCCESS;
  payload: AuthEntities;
}
interface LoginFailureAction {
  type: typeof LOGIN_FAILURE;
  payload: string;
}

interface UpdateActiveRoleAction {
  type: typeof UPDATE_ACTIVE_ROLE;
  payload: number;
}

interface UpdateRolesAction {
  type: typeof UPDATE_ROLES;
  payload: RoleUserEntities[];
}

interface UpdatePermissionsAction {
  type: typeof UPDATE_PERMISSIONS;
  id: number;
  payload: RoleSidebarEntities[];
}

export type AuthActionTypes =
  | LoginRequestAction
  | LoginSuccessAction
  | LoginFailureAction
  | UpdateActiveRoleAction
  | UpdateRolesAction
  | UpdatePermissionsAction;

export const loginRequest = () => ({ type: LOGIN_REQUEST });
export const loginSuccess = (user: AuthEntities) => ({
  type: LOGIN_SUCCESS,
  payload: user,
});
export const loginFailure = (error: string) => ({
  type: LOGIN_FAILURE,
  payload: error,
});
export const updateActiveRole = (roleId: number) => ({
  type: UPDATE_ACTIVE_ROLE,
  payload: roleId,
});
export const updateRoles = (userRoles: RoleUserEntities[]) => ({
  type: UPDATE_ROLES,
  payload: userRoles,
})
export const updatePermissions = (roleId: number, permissions: RoleSidebarEntities[]) => ({
  type: UPDATE_PERMISSIONS,
  id: roleId,
  payload: permissions,
})
