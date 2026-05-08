import { ResponseEntities } from "../../entities/global/ResponseEntities";
import {
  FieldCreateEntities,
  FieldQueryEntities,
  FieldUpdateEntities,
} from "../../entities/worksheet/WorksheetFieldEntities";
import { FieldRepository } from "../../interfaces/worksheet/WorsheetRepository";

export class FieldUseCase {
  constructor(private fieldRepository: FieldRepository) {}

  async getDataField(query: FieldQueryEntities): Promise<ResponseEntities> {
    return this.fieldRepository.getData(query);
  }

  async CreateField(
    data: FieldCreateEntities[],
    menuId: number
  ): Promise<ResponseEntities> {
    return this.fieldRepository.postData(data, menuId);
  }

  async UpdateField(
    id: number | undefined,
    data: FieldUpdateEntities
  ): Promise<ResponseEntities> {
    return this.fieldRepository.updateData(id, data);
  }

  async DeleteField(id: number): Promise<ResponseEntities> {
    return this.fieldRepository.deleteData(id);
  }
}
