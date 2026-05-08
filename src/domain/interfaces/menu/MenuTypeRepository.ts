import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";

export interface TypeMenuRepository {
  getData(): Promise<ResponseEntities>;
  updateStatusData(id: number, data: number): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
}
