import { ResponseEntities } from "../../entities/global/ResponseEntities";

export interface QuerySidebarRepository {
  getData(): Promise<ResponseEntities>;
}