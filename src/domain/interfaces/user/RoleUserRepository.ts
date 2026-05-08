import { ResponseEntities, ResponseEntitiesDetail } from "../../../domain/entities/global/ResponseEntities";
import { RoleUserCreateEntities } from "../../../domain/entities/user/RoleUserEntities";

export interface RoleUserRepository {
  getData(): Promise<ResponseEntities>;
  postData(data: RoleUserCreateEntities): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntitiesDetail>;
}
