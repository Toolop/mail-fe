import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";

export interface TypeFieldRepository {
  getData(): Promise<ResponseEntities>;
}
