import { ResponseEntities, ResponseEntitiesDetail } from "../../entities/global/ResponseEntities";
import { ScheduleYearlyHeaderQueryEntities, ScheduleYearlyHeaderUpdateEntities } from "../../entities/supervision/ScheduleYearlyHeaderEntities";

export interface ScheduleYearlyHeaderRepository {
  getData(query: ScheduleYearlyHeaderQueryEntities): Promise<ResponseEntities>;
  getDetailDataById(id: number): Promise<ResponseEntitiesDetail>;
  getDetailDataByYearUnit(year: number, unitId: number): Promise<ResponseEntitiesDetail>;
  updateData(
    id: number | undefined,
    data: ScheduleYearlyHeaderUpdateEntities
  ): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
  getUnitsList(): Promise<ResponseEntities>;
}