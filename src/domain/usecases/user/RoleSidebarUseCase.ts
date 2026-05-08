import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { RoleSidebarCreateOrUpdateEntities } from "../../entities/user/RoleSidebarEntities";
import { RoleSidebarRepository } from "../../interfaces/user/RoleSidebarRepository";

export class RoleSidebarUseCase {
  constructor(private roleSidebarRepository: RoleSidebarRepository) {}

  async getDataByRoleId(
    roleId: number,
    view: boolean
  ): Promise<ResponseEntities> {
    return this.roleSidebarRepository.getDataByRoleId(roleId, view);
  }
  async createOrUpdateData(
    data: RoleSidebarCreateOrUpdateEntities[]
  ): Promise<ResponseEntities> {
    return this.roleSidebarRepository.createOrUpdateData(data);
  }
}
