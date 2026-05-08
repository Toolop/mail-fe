import { QueryEntities } from "../../entities/global/QueryEntities";
import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { RoleCreateUpdateEntities } from "../../entities/user/RoleEntities";

export interface RoleRepository {
  getData(query: QueryEntities): Promise<ResponseEntities>;
  postData(data: RoleCreateUpdateEntities): Promise<ResponseEntities>;
  editData(id: number, data: RoleCreateUpdateEntities): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
}
