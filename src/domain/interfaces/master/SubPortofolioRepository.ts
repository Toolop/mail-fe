import { ResponseEntities } from "../../entities/global/ResponseEntities";

export interface SubPortofolioRepository {
  getData(): Promise<ResponseEntities>;
  syncData(): Promise<ResponseEntities>;
}
