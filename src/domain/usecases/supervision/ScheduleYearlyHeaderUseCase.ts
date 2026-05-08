import { ResponseEntities, ResponseEntitiesDetail } from "../../entities/global/ResponseEntities";
import { ScheduleYearlyHeaderQueryEntities, ScheduleYearlyHeaderUpdateEntities } from "../../entities/supervision/ScheduleYearlyHeaderEntities";
import { ScheduleYearlyHeaderRepository } from "../../interfaces/supervision/ScheduleYearlyHeaderRepository";

export class ScheduleYearlyHeaderUseCase {
  constructor(private repository: ScheduleYearlyHeaderRepository) {}

  async getDataScheduleYearly(
    query: ScheduleYearlyHeaderQueryEntities
  ): Promise<ResponseEntities> {
    return this.repository.getData(query);
  }

  async getDetailScheduleYearlyHeaderById(
    id: number
  ): Promise<ResponseEntitiesDetail> {
    return this.repository.getDetailDataById(id);
  }

  async getDetailScheduleYearlyHeaderByYearUnit(
    year: number,
    unitId: number
  ): Promise<ResponseEntitiesDetail> {
    return this.repository.getDetailDataByYearUnit(year, unitId);
  }

  async updateDataScheduleYearly(
    id: number | undefined,
    data: ScheduleYearlyHeaderUpdateEntities
  ): Promise<ResponseEntities> {
    return this.repository.updateData(id, data);
  }

  async deleteDataScheduleYearly(id: number): Promise<ResponseEntities> {
    return this.repository.deleteData(id);
  }

  async getUnitsList(): Promise<ResponseEntities> {
    return this.repository.getUnitsList();
  }
}
