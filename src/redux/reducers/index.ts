import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authReducer"; // Adjust the import path if necessary
import pageReducer from "./pageReducer";
import userReducer from "./user/userReducer";

export const rootReducer = combineReducers({
  authReducer,
  pageReducer,
  userReducer,
});

export type RootState = ReturnType<typeof rootReducer>; // For TypeScript support
