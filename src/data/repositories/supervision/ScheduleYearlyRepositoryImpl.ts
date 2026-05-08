import { ApiService } from "../../../config/api/api";
import { QueryEntities } from "../../../domain/entities/global/QueryEntities";
import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import {
  ScheduleYearlyCreateEntities,
  ScheduleYearlyUpdateEntities,
  ScheduleYearlyCreateUpdateEntities,
} from "../../../domain/entities/supervision/ScheduleYearlyEntities";
import { ScheduleYearlyRepository } from "../../../domain/interfaces/supervision/ScheduleYearlyRepository";

export class ScheduleYearlyRepositoryImpl implements ScheduleYearlyRepository {
  token = localStorage.getItem("token");
  config = {
    headers: {
      Authorization: `Bearer ${this.token}`,
    },
  };

  async getData(query: QueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/supervision/schedule-general?page=${query.page}&limit=${query.limit}`
    );
    return response.data as ResponseEntities;
  }
  async postData(
    data: ScheduleYearlyCreateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.post(
      "/supervision/schedule-general",
      data
    );
    return response.data as ResponseEntities;
  }
  async getDetailData(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.get(
      `/supervision/schedule-general/${id}`
    );
    return response.data;
  }
  async updateData(
    id: number,
    data: ScheduleYearlyUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/supervision/schedule-general/${id}`,
      data
    );
    return response.data as ResponseEntities;
  }
  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(
      `/supervision/schedule-general/${id}`
    );
    return response.data as ResponseEntities;
  }
  async upsertData(
    unitId: number,
    unitName: string,
    year: number,
    data: ScheduleYearlyCreateUpdateEntities[]
  ): Promise<ResponseEntities> {
    const response = await ApiService.post(
      `/supervision/schedule-general?unitId=${unitId}&unitName=${unitName}&year=${year}`,
      data
    );
    return response.data as ResponseEntities;
  }
}
