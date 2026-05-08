/* eslint-disable @typescript-eslint/no-explicit-any */
// actionCreators.ts
import axios from 'axios';
import { Dispatch } from 'redux';
import { UserEntities } from '../../../domain/entities/user/UserEntities';
import { UserActionTypes } from './userActionsType';
import { UserRepositoryImpl } from '../../../data/repositories/user/UserRepositoryImplementation';
import { UserUseCase } from '../../../domain/usecases/user/UserUseCase';
import { UserActions } from './userActions';

const userRepository = new UserRepositoryImpl();
const userUseCase = new UserUseCase(userRepository);

// Fetch users
export const fetchUsers = () => {

    return async (dispatch: Dispatch<UserActions>) => {
        dispatch({ type: UserActionTypes.FETCH_USERS_REQUEST });
        try {
            const response = await userUseCase.GetDataUser({
                page: 1,
                limit: 10,
                search: '',
            });
            dispatch({
                type: UserActionTypes.FETCH_USERS_SUCCESS,
                payload: response.data,
            });
        } catch (error: any) {
            dispatch({
                type: UserActionTypes.FETCH_USERS_FAILURE,
                payload: error.message,
            });
        }
    };
};

// Add a user
export const addUser = (user: UserEntities) => {
    return async (dispatch: Dispatch<UserActions>) => {
        dispatch({ type: UserActionTypes.ADD_USER_REQUEST });
        try {
            const response = await axios.post<UserEntities>('https://api.example.com/users', user);
            dispatch({
                type: UserActionTypes.ADD_USER_SUCCESS,
                payload: response.data,
            });
        } catch (error: any) {
            dispatch({
                type: UserActionTypes.ADD_USER_FAILURE,
                payload: error.message,
            });
        }
    };
};

// Update a user
export const updateUser = (id: number, updatedUser: UserEntities) => {
    return async (dispatch: Dispatch<UserActions>) => {
        dispatch({ type: UserActionTypes.UPDATE_USER_REQUEST });
        try {
            const response = await axios.put<UserEntities>(`https://api.example.com/users/${id}`, updatedUser);
            dispatch({
                type: UserActionTypes.UPDATE_USER_SUCCESS,
                payload: response.data,
            });
        } catch (error: any) {
            dispatch({
                type: UserActionTypes.UPDATE_USER_FAILURE,
                payload: error.message,
            });
        }
    };
};

// Delete a user
export const deleteUser = (id: number) => {
    return async (dispatch: Dispatch<UserActions>) => {
        dispatch({ type: UserActionTypes.DELETE_USER_REQUEST });
        try {
            await axios.delete(`https://api.example.com/users/${id}`);
            dispatch({
                type: UserActionTypes.DELETE_USER_SUCCESS,
                payload: id,
            });
        } catch (error: any) {
            dispatch({
                type: UserActionTypes.DELETE_USER_FAILURE,
                payload: error.message,
            });
        }
    };
};
