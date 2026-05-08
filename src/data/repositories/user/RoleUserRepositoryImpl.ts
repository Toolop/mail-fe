import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { RoleUserCreateEntities } from "../../../domain/entities/user/RoleUserEntities";
import { RoleUserRepository } from "../../../domain/interfaces/user/RoleUserRepository";

export class RoleUserRepositoryImpl implements RoleUserRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(): Promise<ResponseEntities> {
    throw new Error("Method not implemented.");
  }
  async postData(data: RoleUserCreateEntities): Promise<ResponseEntities> {
    const response = await ApiService.post("/roleusers", data, this.config);
    return response.data as ResponseEntities;
  }
  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/roleusers/${id}`, this.config);
    return response.data as ResponseEntities;
  }
}
