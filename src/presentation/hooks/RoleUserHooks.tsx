import { useState } from "react";
import { RoleUserCreateEntities } from "../../domain/entities/user/RoleUserEntities";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { RoleUserUseCase } from "../../domain/usecases/user/RoleUserUseCase";
import { RoleUserRepositoryImpl } from "../../data/repositories/user/RoleUserRepositoryImpl";
import { useDispatch, useSelector } from "react-redux";
import { updateRoles } from "../../redux/actions/authActions";
import { UserRepositoryImpl } from "../../data/repositories/user/UserRepositoryImplementation";
import { UserUseCase } from "../../domain/usecases/user/UserUseCase";

export const RoleUserHooks = (setChange: () => void) => {
  const roleUserRepository = new RoleUserRepositoryImpl();
  const roleUseCase = new RoleUserUseCase(roleUserRepository);
  const userRepository = new UserRepositoryImpl();
  const userUseCase = new UserUseCase(userRepository);
  const [addModalRoleUserOpen, setAddRoleUserModal] = useState<boolean>(false);
  const addModalRoleUser = () => setAddRoleUserModal(!addModalRoleUserOpen);

  const dispatch = useDispatch();
  const currentUserId = useSelector(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (state: any) =>
      state.authReducer.auth && state.authReducer.auth.id
  );

  const addDataRoleUser = async (data: RoleUserCreateEntities) => {
    try {
      const res = await roleUseCase.create(data);
    
      if (data.userId === currentUserId) {
        const userResponse = await userUseCase.GetDetailUser();
        dispatch(updateRoles(userResponse.data.roleUser));
      }
    
      SuccessHandlingUtils(res);
    } catch (err: any) {
      ErrorHandlingUtils(err?.response?.data);
    } finally {
      setChange();
    }
  };

  const deleteRoleUser = async (id: number) => {
    try {
      const res = await roleUseCase.delete(id)

      if (res.data.userId === currentUserId) {
        const userResponse = await userUseCase.GetDetailUser();
        dispatch(updateRoles(userResponse.data.roleUser));
      }
      
      SuccessHandlingUtils(res);
    } catch (err: any) {
      ErrorHandlingUtils(err?.response?.data);
    } finally {
      setChange();
    }
  };

  return {
    addModalRoleUser,
    addModalRoleUserOpen,
    addDataRoleUser,
    deleteRoleUser,
  };
};
