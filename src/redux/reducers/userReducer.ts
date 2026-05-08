import { UserEntities } from "../../domain/entities/user/UserEntities";
import {
  ADD_USER,
  DELETE_USER,
  SET_USER,
  SET_USERS,
  UPDATE_USER,
  UserActionTypes,
} from "../actions/userActions";

interface UserState {
  user: UserEntities | null;
  users: UserEntities[];
}

const initialState: UserState = {
  user: null,
  users: [],
};

const userReducer = (
  state = initialState,
  action: UserActionTypes
): UserState => {
  switch (action.type) {
    case SET_USER:
      return { ...state, user: action.payload };
    case SET_USERS:
      return { ...state, users: action.payload };
    case ADD_USER:
      return { ...state, users: [...state.users, action.payload] };
    case UPDATE_USER:
      return {
        ...state,
        users: state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user
        ),
      };
    case DELETE_USER:
      return {
        ...state,
        users: state.users.filter((user) => user.id !== action.payload),
      };
    default:
      return state;
  }
};

export default userReducer;
