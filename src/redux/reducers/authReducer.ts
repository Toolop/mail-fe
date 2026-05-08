import { AuthEntities } from "../../domain/entities/auth/AuthEntities";
import {
  AuthActionTypes,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  UPDATE_ACTIVE_ROLE,
  UPDATE_ROLES,
  UPDATE_PERMISSIONS,
} from "../actions/authActions";

export interface AuthState {
  auth: AuthEntities | null;
  loading: boolean;
  error: string | null;
}

const persistedAuth = localStorage.getItem("auth")
  ? JSON.parse(localStorage.getItem("auth")!)
  : null;

const initialState: AuthState = {
  auth: persistedAuth,
  loading: false,
  error: null,
};

export const authReducer = (
  state = initialState,
  action: AuthActionTypes
): AuthState => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return { ...state, loading: true, error: null };
    case LOGIN_SUCCESS:
      return { ...state, loading: false, auth: action.payload };
    case LOGIN_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case UPDATE_ACTIVE_ROLE: {
      let newUserRole = state.auth?.roles.find(
        (role) => role.Role.id === action.payload
      )
      const newActiveRole = {
        ...newUserRole.Role,
        rRoleSiderbar: newUserRole.rRoleSiderbar,
      }
      const updatedAuth = {
        ...state.auth,
        activeRole: newActiveRole,
      } as AuthEntities;
      localStorage.setItem("auth", JSON.stringify(updatedAuth));
      return { ...state, auth: updatedAuth };
    }
    case UPDATE_ROLES: {
      const updatedAuth = {
        ...state.auth,
        roles: action.payload,
      } as AuthEntities;
      localStorage.setItem("auth", JSON.stringify(updatedAuth));
      return {
        ...state,
        auth: updatedAuth,
      };
    }
    case UPDATE_PERMISSIONS: {
      const { id: roleId, payload: permissions } = action;
      const isActiveRole = state.auth?.activeRole?.id === roleId;
      const updatedRoles = state.auth?.roles.map((role) =>
        role.Role.id === roleId
          ? {
              ...role,
              rRoleSiderbar: permissions,
            }
          : role
      );
      const updatedAuth = {
        ...state.auth,
        roles: updatedRoles,
        activeRole: isActiveRole
          ? {
              ...state.auth?.activeRole,
              rRoleSiderbar: permissions,
            }
          : state.auth?.activeRole,
      } as AuthEntities;
      localStorage.setItem("auth", JSON.stringify(updatedAuth));
      return {
        ...state,
        auth: updatedAuth,
      };
    }
    default:
      return state;
  }
};

export default authReducer;
