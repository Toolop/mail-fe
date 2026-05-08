import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { JasaQueryEntities } from "../../entities/master/JasaEntities";

export interface JasaRepository {
  getData(query: JasaQueryEntities): Promise<ResponseEntities>;
  syncData(): Promise<ResponseEntities>;
}
