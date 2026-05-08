import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";
import {
  MenuCreateEntities,
  MenuPatchTemplateEntities,
  MenuQueryEntities,
  MenuUpdateEntities,
} from "../../entities/menu/MenuEntities";
import { MenuRepository } from "../../interfaces/menu/MenuRepository";

export class MenuUseCase {
  constructor(private menuRepository: MenuRepository) {}

  async getDataMenu(query: MenuQueryEntities): Promise<ResponseEntities> {
    return this.menuRepository.getData(query);
  }
  async CreateMenu(data: MenuCreateEntities): Promise<ResponseEntities> {
    return this.menuRepository.postData(data);
  }
  async getDetailMenu(id: number): Promise<ResponseEntitiesDetail> {
    return this.menuRepository.getDetailData(id);
  }
  async UpdateMenu(
    id: number | undefined,
    data: MenuUpdateEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.menuRepository.updateData(id, data);
  }

  async UpdateStatusMenu(
    id: number,
    data: number
  ): Promise<ResponseEntitiesDetail> {
    return this.menuRepository.updateStatusData(id, data);
  }
  async DeleteMenu(id: number): Promise<ResponseEntitiesDetail> {
    return this.menuRepository.deleteData(id);
  }

  async PatchTemplateMenu(
    id: number | undefined,
    data: MenuPatchTemplateEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.menuRepository.updateTemplateData(id, data);
  }
}
