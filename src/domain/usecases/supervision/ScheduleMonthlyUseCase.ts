import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";
import {
  ScheduleMonthlyQueryEntities,
  ScheduleMonthlyCreateEntities,
  ScheduleMonthlyUpdateEntities,
} from "../../entities/supervision/ScheduleMonthlyEntities";
import { ScheduleMonthlyRepository } from "../../interfaces/supervision/ScheduleMonthlyRepository";

export class ScheduleMonthlyUseCase {
  constructor(private repository: ScheduleMonthlyRepository) {}

  async getDataScheduleMonthly(
    query: ScheduleMonthlyQueryEntities
  ): Promise<ResponseEntities> {
    return this.repository.getData(query);
  }
  async CreateScheduleMonthly(
    data: ScheduleMonthlyCreateEntities
  ): Promise<ResponseEntities> {
    return this.repository.postData(data);
  }
  async getDetailScheduleMonthly(id: number): Promise<ResponseEntitiesDetail> {
    return this.repository.getDetailData(id);
  }
  async UpdateScheduleMonthly(
    id: number | undefined,
    data: ScheduleMonthlyUpdateEntities
  ): Promise<ResponseEntities> {
    return this.repository.updateData(id, data);
  }
  async DeleteScheduleMonthly(id: number): Promise<ResponseEntities> {
    return this.repository.deleteData(id);
  }
  async getUnitsList(): Promise<ResponseEntities> {
    return this.repository.getUnitsList();
  }
}
