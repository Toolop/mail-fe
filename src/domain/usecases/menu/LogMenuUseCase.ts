import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { LogMenuQueryEntities } from "../../entities/log/log_menu_entities";
import { LogMenuRepository } from "../../interfaces/menu/LogMenuRepository";

export class LogMenuUseCase {
  constructor(private logMenuRepository: LogMenuRepository) { }

  async getDataMenu(query: LogMenuQueryEntities): Promise<ResponseEntities> {
    return this.logMenuRepository.getData(query);
  }
}
