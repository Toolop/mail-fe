import { ApiService } from "../../../config/api/api";
import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import {
  ScheduleMonthlyQueryEntities,
  ScheduleMonthlyCreateEntities,
  ScheduleMonthlyUpdateEntities,
} from "../../../domain/entities/supervision/ScheduleMonthlyEntities";
import { ScheduleMonthlyRepository } from "../../../domain/interfaces/supervision/ScheduleMonthlyRepository";

export class ScheduleMonthlyRepositoryImpl
  implements ScheduleMonthlyRepository
{
  token = localStorage.getItem("token");
  config = {
    headers: {
      Authorization: `Bearer ${this.token}`,
    },
  };

  async getData(
    query: ScheduleMonthlyQueryEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/supervision/schedule-detail?unitId=${query.unitId}&year=${query.year}&month=${query.month}&page=${query.page}&limit=${query.limit}`
    );
    return response.data as ResponseEntities;
  }
  async postData(
    data: ScheduleMonthlyCreateEntities
  ): Promise<ResponseEntities> {
    
    // set default status
    const newData = {
      ...data,
      statusId: 1
    } as ScheduleMonthlyCreateEntities

    const response = await ApiService.post(
      "/supervision/schedule-detail",
      newData
    );
    return response.data as ResponseEntities;
  }
  async getDetailData(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.get(`/supervision/schedule-detail/${id}`);
    return response.data;
  }
  async updateData(
    id: number,
    data: ScheduleMonthlyUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/supervision/schedule-detail/${id}`,
      data
    );
    return response.data as ResponseEntities;
  }
  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(
      `/supervision/schedule-detail/${id}`
    );
    return response.data as ResponseEntities;
  }
  async getUnitsList(): Promise<ResponseEntities> {
    const response = await ApiService.get(
      "/supervision/schedule-detail/units",
      this.config
    );
    return response.data as ResponseEntities;
  }
}
