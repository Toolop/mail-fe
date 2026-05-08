import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { SidebarRepository } from "../../../domain/interfaces/master/SidebarRepository";
import { ApiService } from "../../../config/api/api";
export class SidebarRepositoryImpl implements SidebarRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };
  async getData(): Promise<ResponseEntities> {
    const response = await ApiService.get("/sidebars", this.config);
    return response.data;
  }
}
