import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";

import { ApiService } from "../../../config/api/api";
import { OrderJasaRepository } from "../../../domain/interfaces/order/OrderJasaRepository";
import {
  OrderJasaCreateEntities,
  OrderJasaQueryEntities,
  OrderJasaUpdateEntities,
} from "../../../domain/entities/order/OrderJasaEntities";

export class OrderJasaRepositoryImpl implements OrderJasaRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(query: OrderJasaQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/order-jasa-assign?search=${query.search}&page=${query.page}&limit=${query.limit}&jasa=${query.jasa}&status=${query.status}`,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async postData(data: OrderJasaCreateEntities): Promise<ResponseEntities> {
    const response = await ApiService.post("/order-jasa", data, this.config);
    return response.data as ResponseEntities;
  }

  async updateData(
    id: number,
    data: OrderJasaUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/order-jasa/${id}`,
      data,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async updateStatusData(id: number, data: number): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/order-jasa/${id}`,
      { status: data },
      this.config
    );
    return response.data as ResponseEntities;
  }

  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/order-jasa/${id}`, this.config);
    return response.data as ResponseEntities;
  }
}
