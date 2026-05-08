import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { JasaQueryEntities } from "../../entities/master/JasaEntities";
import { JasaRepository } from "../../interfaces/master/JasaRepository";

export class JasaUseCase {
  constructor(private jasaRepository: JasaRepository) { }

  async getDataUseCase(query: JasaQueryEntities): Promise<ResponseEntities> {
    return this.jasaRepository.getData(query);
  }
  async syncDataUseCase(): Promise<ResponseEntities> {
    return this.jasaRepository.syncData();
  }
}
