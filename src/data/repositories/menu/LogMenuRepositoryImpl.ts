import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { LogMenuQueryEntities } from "../../../domain/entities/log/log_menu_entities";
import { LogMenuRepository } from "../../../domain/interfaces/menu/LogMenuRepository";
import { ApiService } from "../../../config/api/api";

export class LogMenuRepositoryImpl implements LogMenuRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(query: LogMenuQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/log-changes?menuId=${query.menuId}&search=${query.search}&page=${query.page}&limit=${query.limit}`,
      this.config
    );
    return response.data as ResponseEntities;
  }
}
