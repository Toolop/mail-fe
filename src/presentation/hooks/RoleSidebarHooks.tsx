import { useEffect, useState } from "react";
import { RoleSidebarRepositoryImpl } from "../../data/repositories/user/RoleSidebarRepositoryImpl";
import { RoleSidebarUseCase } from "../../domain/usecases/user/RoleSidebarUseCase";
import {
  RoleSidebarCreateOrUpdateEntities,
  RoleSidebarEntities,
} from "../../domain/entities/user/RoleSidebarEntities";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { useDispatch, useSelector } from "react-redux";
import { updatePermissions } from "../../redux/actions/authActions";

export const RoleSidebarHooks = (roleId: number, view: boolean = false) => {
  const roleSidebarRepository = new RoleSidebarRepositoryImpl();
  const roleSidebarUseCase = new RoleSidebarUseCase(roleSidebarRepository);
  const [data, setData] = useState<RoleSidebarEntities[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [change, setChange] = useState(false);
  const setChangeRole = () => {
    setChange(!change);
  };

  const dispatch = useDispatch();
  const userActiveRoleId = useSelector((state: any) => state.authReducer.auth.activeRole.id);
  const userRoleIds = useSelector((state: any) => state.authReducer.auth.roles.map((role: any) => role.roleId));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await roleSidebarUseCase.getDataByRoleId(roleId, view);
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchData();
  }, [change]);

  const postRoleSidebars = async (
    roleId: number,
    data: RoleSidebarCreateOrUpdateEntities[]
  ) => {
    setLoadingSubmit(true);
    await roleSidebarUseCase
      .createOrUpdateData(data)
      .then((res) => {
        if (roleId === userActiveRoleId || userRoleIds.includes(roleId)) {
          dispatch(updatePermissions(roleId, res.data))
        }
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        if (err.code === "ECONNABORTED") {
          ErrorHandlingUtils({
            status: "Pengmabilan gagal",
            message: "Request timed out. Please try again later.",
          });
        } else {
          ErrorHandlingUtils(err.response.data);
        }
      })
      .finally(() => {
        setLoadingSubmit(false);
        setChange((prev) => !prev);
      });
  };

  return {
    data,
    loading,
    setLoading,
    error,
    postRoleSidebars,
    loadingSubmit,
    change,
    setChange,
    setChangeRole,
  };
};
