import { QueryEntities } from "../../entities/global/QueryEntities";
import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";
import {
  ScheduleYearlyCreateEntities,
  ScheduleYearlyUpdateEntities,
  ScheduleYearlyCreateUpdateEntities,
} from "../../entities/supervision/ScheduleYearlyEntities";

export interface ScheduleYearlyRepository {
  getData(query: QueryEntities): Promise<ResponseEntities>;
  postData(data: ScheduleYearlyCreateEntities): Promise<ResponseEntities>;
  getDetailData(id: number): Promise<ResponseEntitiesDetail>;
  updateData(
    id: number | undefined,
    data: ScheduleYearlyUpdateEntities
  ): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
  upsertData(
    unitId: number,
    unitName: string,
    year: number,
    data: ScheduleYearlyCreateUpdateEntities[]
  ): Promise<ResponseEntities>;
}
