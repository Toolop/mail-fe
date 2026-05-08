import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { PortofolioRepository } from "../../../domain/interfaces/master/PortofolioRepository";
import { ApiService } from "../../../config/api/api";

export class PortofolioRepositoryImpl implements PortofolioRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(): Promise<ResponseEntities> {
    const response = await ApiService.get(`/portofolio`, this.config);
    return response.data as ResponseEntities;
  }
  async syncData(): Promise<ResponseEntities> {
    const response = await ApiService.put(`/portofolio`, this.config);
    return response.data as ResponseEntities;
  }
}
