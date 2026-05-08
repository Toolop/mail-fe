import { ApiService } from "../../../config/api/api";
import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import { StatusRepository } from "../../../domain/interfaces/master/StatusRepository";

export class StatusRepositoryImpl implements StatusRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(module?: string): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/status?module=${module}`,
      this.config
    );
    return response.data;
  }
  async getById(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.get(`/status/${id}`, this.config);
    return response.data;
  }
}
