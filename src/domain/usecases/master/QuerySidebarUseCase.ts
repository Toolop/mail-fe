import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { QuerySidebarRepository } from "../../interfaces/master/QuerySidebarRepository";

export class QuerySidebarUseCase {
  constructor(private repository: QuerySidebarRepository) {}

  async getDataUseCase(): Promise<ResponseEntities> {
    return this.repository.getData();
  }
}
