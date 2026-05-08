import { ResponseEntities } from "../../entities/global/ResponseEntities";
import {
  AssignCreateEntities,
  AssignQueryEntities,
} from "../../entities/auth/AssignEntities";
import { AssignRepository } from "../../interfaces/order/AssignRepository";

export class AssignUseCase {
  constructor(private assignRepository: AssignRepository) { }

  async getDataUseCase(query: AssignQueryEntities): Promise<ResponseEntities> {
    return this.assignRepository.getData(query);
  }
  async create(data: AssignCreateEntities): Promise<ResponseEntities> {
    return this.assignRepository.postData(data);
  }
  async delete(id: number): Promise<ResponseEntities> {
    return this.assignRepository.deleteData(id);
  }
}
