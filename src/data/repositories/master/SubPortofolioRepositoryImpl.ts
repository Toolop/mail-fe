import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { SubPortofolioRepository } from "../../../domain/interfaces/master/SubPortofolioRepository";
import { ApiService } from "../../../config/api/api";

export class SubPortofolioRepositoryImpl implements SubPortofolioRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(): Promise<ResponseEntities> {
    const response = await ApiService.get(`/subportofolio`, this.config);
    return response.data as ResponseEntities;
  }
  async syncData(): Promise<ResponseEntities> {
    const response = await ApiService.put(`/subportofolio`, this.config);
    return response.data as ResponseEntities;
  }
}
