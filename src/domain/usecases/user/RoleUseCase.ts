import { QueryEntities } from "../../entities/global/QueryEntities";
import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { RoleCreateUpdateEntities } from "../../entities/user/RoleEntities";
import { RoleRepository } from "../../interfaces/user/RoleRepository";

export class RoleUseCase {
  constructor(private roleRepository: RoleRepository) { }

  async getDataUseCase(query: QueryEntities): Promise<ResponseEntities> {
    return this.roleRepository.getData(query);
  }
  async create(data: RoleCreateUpdateEntities): Promise<ResponseEntities> {
    return this.roleRepository.postData(data);
  }

  async update(
    id: number,
    data: RoleCreateUpdateEntities
  ): Promise<ResponseEntities> {
    return this.roleRepository.editData(id, data);
  }

  async delete(id: number): Promise<ResponseEntities> {
    return this.roleRepository.deleteData(id);
  }
}
