/* eslint-disable @typescript-eslint/no-explicit-any */
import { useSelector } from "react-redux";
import { useMemo } from "react";
import { RoleSidebarEntities } from "../../../domain/entities/user/RoleSidebarEntities";
import { SidebarEntities } from "../../../domain/entities/user/SidebarEntitites";

export const useSidebarAccess = (): RoleSidebarEntities | null => {
  const sidebarId = useSelector((state: any) => state.pageReducer.sidebarId);
  const activeRole = useSelector(
    (state: any) => state.authReducer.auth.activeRole
  );

  const currentAccess = useMemo(() => {
    if (!sidebarId || !activeRole?.rRoleSiderbar) return null;

    return (
      activeRole.rRoleSiderbar.find(
        (access: any) => access.sidebarId === sidebarId
      ) || null
    );
  }, [sidebarId, activeRole]);

  return (
    currentAccess ||
    ({
      id: 0,
      Sidebar: new SidebarEntities(0, "", "", 0, 0, []),
      sidebarId: 0,
      QuerySidebar: null,
      querySidebarId: 0,
      roleId: 0,
      create: false,
      read: false,
      update: false,
      delete: false,
      validate: false,
      approve: false,
    } as RoleSidebarEntities)
  );
};
