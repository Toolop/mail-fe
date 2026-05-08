import {
  AssignCreateEntities,
  AssignQueryEntities,
} from "../../../domain/entities/auth/AssignEntities";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { AssignRepository } from "../../../domain/interfaces/order/AssignRepository";
import { configToken } from "../../utils/token";
import { ApiService } from "../../../config/api/api";

export class AssignRepositoryImpl implements AssignRepository {
  async getData(query: AssignQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/assign?search=${query.search}&page=${query.page}&limit=${query.limit}&orderJasaId=${query.orderJasaId}&userId=${query.userId}`,
      configToken
    );
    return response.data as ResponseEntities;
  }
  async postData(data: AssignCreateEntities): Promise<ResponseEntities> {
    const response = await ApiService.post("/assign", data, configToken);
    return response.data as ResponseEntities;
  }
  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/assign/${id}`, configToken);
    return response.data as ResponseEntities;
  }
}
