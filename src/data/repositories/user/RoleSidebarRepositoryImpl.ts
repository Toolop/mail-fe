import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { RoleSidebarCreateOrUpdateEntities } from "../../../domain/entities/user/RoleSidebarEntities";
import { RoleSidebarRepository } from "../../../domain/interfaces/user/RoleSidebarRepository";

export class RoleSidebarRepositoryImpl implements RoleSidebarRepository {
  async getDataByRoleId(
    roleId: number,
    view: boolean
  ): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/rolesidebars?detailed=true&view=${view}&roleId=${roleId}`
    );
    return response.data as ResponseEntities;
  }
  async createOrUpdateData(
    data: RoleSidebarCreateOrUpdateEntities[]
  ): Promise<ResponseEntities> {
    const response = await ApiService.post("/rolesidebars/upsert-batch", data);
    return response.data as ResponseEntities;
  }
}
