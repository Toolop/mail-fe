import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { LogMenuQueryEntities } from "../../../domain/entities/log/log_menu_entities";
export interface LogMenuRepository {
  getData(query: LogMenuQueryEntities): Promise<ResponseEntities>;
}
