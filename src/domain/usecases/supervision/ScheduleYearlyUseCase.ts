import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";
import {
  ScheduleYearlyCreateEntities,
  ScheduleYearlyUpdateEntities,
  ScheduleYearlyCreateUpdateEntities,
  ScheduleYearlyQueryEntities,
} from "../../entities/supervision/ScheduleYearlyEntities";
import { ScheduleYearlyRepository } from "../../interfaces/supervision/ScheduleYearlyRepository";

export class ScheduleYearlyUseCase {
  constructor(private repository: ScheduleYearlyRepository) {}

  async getDataScheduleYearly(
    query: ScheduleYearlyQueryEntities
  ): Promise<ResponseEntities> {
    return this.repository.getData(query);
  }
  async CreateScheduleYearly(
    data: ScheduleYearlyCreateEntities
  ): Promise<ResponseEntities> {
    return this.repository.postData(data);
  }
  async getDetailScheduleYearly(id: number): Promise<ResponseEntitiesDetail> {
    return this.repository.getDetailData(id);
  }
  async UpdateScheduleYearly(
    id: number | undefined,
    data: ScheduleYearlyUpdateEntities
  ): Promise<ResponseEntities> {
    return this.repository.updateData(id, data);
  }
  async DeleteScheduleYearly(id: number): Promise<ResponseEntities> {
    return this.repository.deleteData(id);
  }
  async UpsertScheduleYearly(
    unitId: number,
    unitName: string,
    year: number,
    data: ScheduleYearlyCreateUpdateEntities[]
  ): Promise<ResponseEntities> {
    return this.repository.upsertData(unitId, unitName, year, data);
  }
}
