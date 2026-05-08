import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { SubPortofolioRepository } from "../../interfaces/master/SubPortofolioRepository";

export class SubPortofolioUseCase {
  constructor(private repository: SubPortofolioRepository) { }

  async getDataUseCase(): Promise<ResponseEntities> {
    return this.repository.getData();
  }
  async syncDataUseCase(): Promise<ResponseEntities> {
    return this.repository.syncData();
  }
}
