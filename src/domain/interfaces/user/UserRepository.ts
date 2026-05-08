import { ResponseEntities, ResponseEntitiesDetail } from "../../../domain/entities/global/ResponseEntities";
import {
  UserCreateEntities,
  UserQueryEntities,
  UserUpdateEntities,
} from "../../../domain/entities/user/UserEntities";

export interface UserRepository {
  getData(query: UserQueryEntities): Promise<ResponseEntities>;
  getDetailUser(): Promise<ResponseEntitiesDetail>;
  postData(data: UserCreateEntities): Promise<ResponseEntities>;
  updateData(
    id: number | undefined,
    data: UserUpdateEntities
  ): Promise<ResponseEntities>;
  updateStatusData(id: number, data: number): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
}
