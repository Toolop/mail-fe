import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import {
  AssignCreateEntities,
  AssignQueryEntities,
} from "../../../domain/entities/auth/AssignEntities";

export interface AssignRepository {
  getData(query: AssignQueryEntities): Promise<ResponseEntities>;
  postData(data: AssignCreateEntities): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
}
