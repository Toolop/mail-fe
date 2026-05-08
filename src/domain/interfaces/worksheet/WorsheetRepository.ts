import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import {
  FieldCreateEntities,
  FieldQueryEntities,
  FieldUpdateEntities,
} from "../../../domain/entities/worksheet/WorksheetFieldEntities";

export interface FieldRepository {
  getData(query: FieldQueryEntities): Promise<ResponseEntities>;
  postData(
    data: FieldCreateEntities[],
    menuId: number
  ): Promise<ResponseEntities>;
  updateData(
    id: number | undefined,
    data: FieldUpdateEntities
  ): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
}
