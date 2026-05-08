import { ResponseEntities, ResponseEntitiesDetail } from "../../entities/global/ResponseEntities";
import { RoleUserCreateEntities } from "../../entities/user/RoleUserEntities";
import { RoleUserRepository } from "../../interfaces/user/RoleUserRepository";

export class RoleUserUseCase {
  constructor(private roleUserRepository: RoleUserRepository) { }

  async getDataUseCase(): Promise<ResponseEntities> {
    return this.roleUserRepository.getData();
  }
  async create(data: RoleUserCreateEntities): Promise<ResponseEntities> {
    return this.roleUserRepository.postData(data);
  }
  async delete(id: number): Promise<ResponseEntitiesDetail> {
    return this.roleUserRepository.deleteData(id);
  }
}
