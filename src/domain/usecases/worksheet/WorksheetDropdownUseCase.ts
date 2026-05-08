import { ResponseEntities } from "../../entities/global/ResponseEntities";
import {
  WorksheetFieldDropdownQueryEntities,
  WorksheetFieldDropdownCreateEntities,
  WorksheetFieldDropdownUpdateEntities,
} from "../../entities/worksheet/WorksheetDropdown";
import { WorksheetDropdownRepository } from "../../interfaces/worksheet/WorksheetDropdownRepository";

export class WorksheetFieldDropdownUseCase {
  constructor(
    private worksheetDropdownRepository: WorksheetDropdownRepository
  ) {}

  async getDataWorksheetDropdown(
    query: WorksheetFieldDropdownQueryEntities
  ): Promise<ResponseEntities> {
    return this.worksheetDropdownRepository.getData(query);
  }
  async CreateWorksheetDropdown(
    data: WorksheetFieldDropdownCreateEntities
  ): Promise<ResponseEntities> {
    return this.worksheetDropdownRepository.postData(data);
  }
  async UpdateWorksheetDropdown(
    id: number | undefined,
    data: WorksheetFieldDropdownUpdateEntities
  ): Promise<ResponseEntities> {
    return this.worksheetDropdownRepository.updateData(id, data);
  }

  async DeleteWorksheetDropdown(id: number): Promise<ResponseEntities> {
    return this.worksheetDropdownRepository.deleteData(id);
  }
}
