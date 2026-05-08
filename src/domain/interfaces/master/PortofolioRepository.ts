import { ResponseEntities } from "../../entities/global/ResponseEntities";

export interface PortofolioRepository {
  getData(): Promise<ResponseEntities>;
  syncData(): Promise<ResponseEntities>;
}
