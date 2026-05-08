import {
  ExcelValuesCreateEntities,
  ExcelValuesUpdateEntities,
  FieldValuesCreateEntities,
  FieldValuesQueryEntities,
  FieldValuesUpdateEntities,
} from "../../entities/worksheet/FieldValuesEntities";
import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";

export interface FieldValuesRepository {
  getData(query: FieldValuesQueryEntities): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
  postData(
    data: FieldValuesCreateEntities[],
    noOrder: string,
    menuId: number
  ): Promise<ResponseEntitiesDetail>;
  editData(
    id: number,
    data: (FieldValuesCreateEntities | FieldValuesUpdateEntities)[]
  ): Promise<ResponseEntitiesDetail>;
  excelPostData(
    data: ExcelValuesCreateEntities,
    noOrder: string,
    menuId: number
  ): Promise<ResponseEntities>;
  excelEditData(
    id: number,
    data: ExcelValuesUpdateEntities
  ): Promise<ResponseEntitiesDetail>;
}
