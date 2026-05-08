import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import {
  MenuCreateEntities,
  MenuPatchTemplateEntities,
  MenuQueryEntities,
  MenuUpdateEntities,
} from "../../../domain/entities/menu/MenuEntities";

export interface MenuRepository {
  getData(query: MenuQueryEntities): Promise<ResponseEntities>;
  postData(data: MenuCreateEntities): Promise<ResponseEntities>;
  getDetailData(id: number): Promise<ResponseEntitiesDetail>;
  updateData(
    id: number | undefined,
    data: MenuUpdateEntities
  ): Promise<ResponseEntities>;
  updateStatusData(id: number, data: number): Promise<ResponseEntitiesDetail>;
  deleteData(id: number): Promise<ResponseEntitiesDetail>;
  updateTemplateData(
    id: number | undefined,
    data: MenuPatchTemplateEntities
  ): Promise<ResponseEntitiesDetail>;
}
