import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { MenuUpdateEntities } from "../../../domain/entities/menu/MenuEntities";
import { TypeMenuRepository } from "../../../domain/interfaces/menu/MenuTypeRepository";

export class TypeMenuRepositoryImpl implements TypeMenuRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(): Promise<ResponseEntities> {
    const response = await ApiService.get(`/type-menu`, this.config);
    return response.data as ResponseEntities;
  }

  async updateData(
    id: number,
    data: MenuUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(`/menu/${id}`, data, this.config);
    return response.data as ResponseEntities;
  }

  async updateStatusData(id: number, data: number): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/menu/${id}`,
      { status: data },
      this.config
    );
    return response.data as ResponseEntities;
  }

  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/menu/${id}`, this.config);
    return response.data as ResponseEntities;
  }
}
