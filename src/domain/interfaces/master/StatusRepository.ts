import { ResponseEntities, ResponseEntitiesDetail } from "../../entities/global/ResponseEntities"

export interface StatusRepository {
  getData(module?: string): Promise<ResponseEntities>
  getById(id: number): Promise<ResponseEntitiesDetail>
}