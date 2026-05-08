import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { TypeFieldRepository } from "../../../domain/interfaces/worksheet/TypeFieldRepository";
import { ApiService } from "../../../config/api/api";

export class TypeFieldRepositoryImpl implements TypeFieldRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(): Promise<ResponseEntities> {
    const response = await ApiService.get(`/type-fields`, this.config);
    return response.data as ResponseEntities;
  }
}
