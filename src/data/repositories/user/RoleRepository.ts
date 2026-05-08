import { ApiService } from "../../../config/api/api";
import { QueryEntities } from "../../../domain/entities/global/QueryEntities";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { RoleCreateUpdateEntities } from "../../../domain/entities/user/RoleEntities";
import { RoleRepository } from "../../../domain/interfaces/user/RoleRepository";

export class RoleRepositoryImpl implements RoleRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(query: QueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(`/roles?search=${query.search}&page=${query.page}&limit=${query.limit}`, this.config);
    return response.data as ResponseEntities;
  }
  async postData(data: RoleCreateUpdateEntities): Promise<ResponseEntities> {
    const response = await ApiService.post("/roles", data, this.config);
    return response.data as ResponseEntities;
  }
  async editData(
    id: number,
    data: RoleCreateUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(`/roles/${id}`, data, this.config);
    return response.data as ResponseEntities;
  }
  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/roles/${id}`, this.config);
    return response.data as ResponseEntities;
  }
}
