// reducer.ts

import {
  UserEntities,
  UserState,
} from "../../../domain/entities/user/UserEntities";
import { UserActions } from "./../../actions/user/userActions";
import { UserActionTypes } from "../../actions/user/userActionsType";

const initialState: UserState = {
  loading: false,
  users: [],
  error: "",
};

const userReducer = (state = initialState, action: UserActions): UserState => {
  switch (action.type) {
    case UserActionTypes.FETCH_USERS_REQUEST:
    case UserActionTypes.ADD_USER_REQUEST:
    case UserActionTypes.UPDATE_USER_REQUEST:
    case UserActionTypes.DELETE_USER_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case UserActionTypes.FETCH_USERS_SUCCESS:
      return {
        ...state,
        loading: false,
        users: action.payload,
        error: "",
      };

    case UserActionTypes.ADD_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        users: [...state.users, action.payload],
        error: "",
      };

    case UserActionTypes.UPDATE_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        users: state.users.map((user: UserEntities) =>
          user.id === action.payload.id ? action.payload : user
        ),
        error: "",
      };

    case UserActionTypes.DELETE_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        users: state.users.filter(
          (user: UserEntities) => user.id !== action.payload
        ),
        error: "",
      };

    case UserActionTypes.FETCH_USERS_FAILURE:
    case UserActionTypes.ADD_USER_FAILURE:
    case UserActionTypes.UPDATE_USER_FAILURE:
    case UserActionTypes.DELETE_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default userReducer;
