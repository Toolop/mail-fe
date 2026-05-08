import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import {
  WorksheetFieldDropdownQueryEntities,
  WorksheetFieldDropdownCreateEntities,
  WorksheetFieldDropdownUpdateEntities,
} from "../../../domain/entities/worksheet/WorksheetDropdown";

export interface WorksheetDropdownRepository {
  getData(
    query: WorksheetFieldDropdownQueryEntities
  ): Promise<ResponseEntities>;
  postData(
    data: WorksheetFieldDropdownCreateEntities
  ): Promise<ResponseEntities>;
  updateData(
    id: number | undefined,
    data: WorksheetFieldDropdownUpdateEntities
  ): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
}
