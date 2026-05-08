import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { QuerySidebarRepository } from "../../../domain/interfaces/master/QuerySidebarRepository";

export class QuerySidebarRepositoryImpl implements QuerySidebarRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(): Promise<ResponseEntities> {
    const response = await ApiService.get("/query-sidebar", this.config);
    return response.data;
  }
}
