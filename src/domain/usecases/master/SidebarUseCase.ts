import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { SidebarRepository } from "../../interfaces/master/SidebarRepository";

export class SidebarUseCase {
  constructor(private sidebarRepository: SidebarRepository) {}

  async getDataUseCase(): Promise<ResponseEntities> {
    return this.sidebarRepository.getData();
  }
}
