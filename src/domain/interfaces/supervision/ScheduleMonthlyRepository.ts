import { ResponseEntities, ResponseEntitiesDetail } from "../../entities/global/ResponseEntities";
import { ScheduleMonthlyQueryEntities, ScheduleMonthlyCreateEntities, ScheduleMonthlyUpdateEntities } from "../../entities/supervision/ScheduleMonthlyEntities";

export interface ScheduleMonthlyRepository {
  getData(query: ScheduleMonthlyQueryEntities): Promise<ResponseEntities>;
  postData(data: ScheduleMonthlyCreateEntities): Promise<ResponseEntities>;
  getDetailData(id: number): Promise<ResponseEntitiesDetail>;
  updateData(
    id: number | undefined,
    data: ScheduleMonthlyUpdateEntities
  ): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
  getUnitsList(): Promise<ResponseEntities>;
}