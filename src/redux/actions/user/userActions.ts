import { UserEntities } from "../../../domain/entities/user/UserEntities";
import { UserActionTypes } from "./userActionsType";


interface FetchUsersRequestAction {
    type: UserActionTypes.FETCH_USERS_REQUEST;
}

interface FetchUsersSuccessAction {
    type: UserActionTypes.FETCH_USERS_SUCCESS;
    payload: UserEntities[];
}

interface FetchUsersFailureAction {
    type: UserActionTypes.FETCH_USERS_FAILURE;
    payload: string;
}

interface AddUserRequestAction {
    type: UserActionTypes.ADD_USER_REQUEST;
}

interface AddUserSuccessAction {
    type: UserActionTypes.ADD_USER_SUCCESS;
    payload: UserEntities;
}

interface AddUserFailureAction {
    type: UserActionTypes.ADD_USER_FAILURE;
    payload: string;
}

interface UpdateUserRequestAction {
    type: UserActionTypes.UPDATE_USER_REQUEST;
}

interface UpdateUserSuccessAction {
    type: UserActionTypes.UPDATE_USER_SUCCESS;
    payload: UserEntities;
}

interface UpdateUserFailureAction {
    type: UserActionTypes.UPDATE_USER_FAILURE;
    payload: string;
}

interface DeleteUserRequestAction {
    type: UserActionTypes.DELETE_USER_REQUEST;
}

interface DeleteUserSuccessAction {
    type: UserActionTypes.DELETE_USER_SUCCESS;
    payload: number; // ID of deleted user
}

interface DeleteUserFailureAction {
    type: UserActionTypes.DELETE_USER_FAILURE;
    payload: string;
}

// Union of all action types
export type UserActions =
    | FetchUsersRequestAction
    | FetchUsersSuccessAction
    | FetchUsersFailureAction
    | AddUserRequestAction
    | AddUserSuccessAction
    | AddUserFailureAction
    | UpdateUserRequestAction
    | UpdateUserSuccessAction
    | UpdateUserFailureAction
    | DeleteUserRequestAction
    | DeleteUserSuccessAction
    | DeleteUserFailureAction;
