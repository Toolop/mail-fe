import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { PortofolioRepository } from "../../interfaces/master/PortofolioRepository";

export class PortofolioUseCase {
  constructor(private repository: PortofolioRepository) { }

  async getDataUseCase(): Promise<ResponseEntities> {
    return this.repository.getData();
  }
  async syncDataUseCase(): Promise<ResponseEntities> {
    return this.repository.syncData();
  }
}
