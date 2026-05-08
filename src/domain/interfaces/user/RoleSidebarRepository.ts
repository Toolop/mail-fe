import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { RoleSidebarCreateOrUpdateEntities } from "../../entities/user/RoleSidebarEntities";

export interface RoleSidebarRepository {
  getDataByRoleId: (roleId: number, view: boolean) => Promise<ResponseEntities>;
  createOrUpdateData: (
    data: RoleSidebarCreateOrUpdateEntities[]
  ) => Promise<ResponseEntities>;
}
