import { FieldValuesRepositoryImpl } from "../../../data/repositories/worksheet/FieldValuesRepositoryImpl";
import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";
import {
  ExcelValuesCreateEntities,
  ExcelValuesUpdateEntities,
  FieldValuesCreateEntities,
  FieldValuesQueryEntities,
  FieldValuesUpdateEntities,
} from "../../entities/worksheet/FieldValuesEntities";

export class FieldValuesUseCase {
  constructor(private inspectionRepository: FieldValuesRepositoryImpl) {}

  async getDataUseCase(
    query: FieldValuesQueryEntities
  ): Promise<ResponseEntities> {
    return this.inspectionRepository.getData(query);
  }
  async postData(
    data: FieldValuesCreateEntities[],
    noOrder: string,
    menuId: number
  ): Promise<ResponseEntities> {
    return this.inspectionRepository.postData(data, noOrder, menuId);
  }
  async editData(
    id: number,
    data: (FieldValuesCreateEntities | FieldValuesUpdateEntities)[]
  ): Promise<ResponseEntitiesDetail> {
    return this.inspectionRepository.editData(id, data);
  }
  async delete(id: number): Promise<ResponseEntities> {
    return this.inspectionRepository.deleteData(id);
  }
  async excelPostData(
    data: ExcelValuesCreateEntities,
    noOrder: string,
    menuId: number
  ): Promise<ResponseEntities> {
    return this.inspectionRepository.excelPostData(data, noOrder, menuId);
  }
  async excelEditData(
    id: number,
    data: ExcelValuesUpdateEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.inspectionRepository.excelEditData(id, data);
  }
}
