import { ApiService } from "../../../config/api/api";
import { ResponseEntities, ResponseEntitiesDetail } from "../../../domain/entities/global/ResponseEntities";
import {
  ScheduleYearlyHeaderQueryEntities,
  ScheduleYearlyHeaderUpdateEntities,
} from "../../../domain/entities/supervision/ScheduleYearlyHeaderEntities";
import { ScheduleYearlyHeaderRepository } from "../../../domain/interfaces/supervision/ScheduleYearlyHeaderRepository";

export class ScheduleYearlyHeaderRepositoryImpl
  implements ScheduleYearlyHeaderRepository
{
  token = localStorage.getItem("token");
  config = {
    headers: {
      Authorization: `Bearer ${this.token}`,
    },
  };

  async getData(
    query: ScheduleYearlyHeaderQueryEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/supervision/schedule-general-header?unitId=${query.unitId}&year=${query.year}&page=${query.page}&limit=${query.limit}`
    );
    return response.data as ResponseEntities;
  }
  async getDetailDataById(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.get(
      `/supervision/schedule-general-header/${id}`,
      this.config
    );
    return response.data as ResponseEntitiesDetail;
  }
  async getDetailDataByYearUnit(year: number, unitId: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.get(
      `/supervision/schedule-general-header?unitId=${unitId}&year=${year}&page=1&limit=1`,
      this.config
    );
    const data = {
      ...response.data,
      data: response.data.data[0],
    }
    return data as ResponseEntitiesDetail;
  }
  async updateData(
    id: number | undefined,
    data: ScheduleYearlyHeaderUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/supervision/schedule-general-header/${id}`,
      data
    );
    return response.data as ResponseEntities;
  }
  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(
      `/supervision/schedule-general-header/${id}`
    );
    return response.data as ResponseEntities;
  }
  async getUnitsList(): Promise<ResponseEntities> {
    const response = await ApiService.get(
      "/supervision/schedule-general-header/units",
      this.config
    );
    return response.data as ResponseEntities;
  }
}
