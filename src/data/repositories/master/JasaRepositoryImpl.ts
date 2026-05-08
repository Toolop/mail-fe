import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { JasaQueryEntities } from "../../../domain/entities/master/JasaEntities";
import { JasaRepository } from "../../../domain/interfaces/master/JasaRepository";
import { ApiService } from "../../../config/api/api";

export class JasaRepositoryImpl implements JasaRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(query: JasaQueryEntities): Promise<ResponseEntities> {

    const response = await ApiService.get(`/jasa?search=${query.search}&limit=${query.limit}&page=${query.page}`, this.config);
    return response.data as ResponseEntities;
  }
  async syncData(): Promise<ResponseEntities> {
    const response = await ApiService.get(`/jasa`, this.config);
    return response.data as ResponseEntities;
  }
}
