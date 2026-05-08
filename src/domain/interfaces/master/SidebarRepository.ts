import { ResponseEntities } from "../../entities/global/ResponseEntities";

export interface SidebarRepository {
  getData(): Promise<ResponseEntities>;
}
