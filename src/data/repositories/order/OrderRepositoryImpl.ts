import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import {
  OrderCreateEntities,
  OrderERPQueryEntities,
  OrderQueryEntities,
  OrderUpdateEntities,
} from "../../../domain/entities/order/OrderEntities";
import { OrderRepository } from "../../../domain/interfaces/order/OrderRepository";
import { ApiOrderERPService, ApiService } from "../../../config/api/api";

export class OrderRepositoryImpl implements OrderRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getDataERP(
    query: OrderERPQueryEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiOrderERPService.get(
      `/get_data_order?order_number=${query.nomor_order}`
    );
    return response.data;
  }

  async getData(query: OrderQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/orders?search=${query.search}&page=${query.page}&limit=${query.limit}&jasa=${query.jasa}&status=${query.status}`,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async postData(data: OrderCreateEntities): Promise<ResponseEntities> {
    const response = await ApiService.post("/orders", data, this.config);
    return response.data as ResponseEntities;
  }

  async updateData(
    id: number,
    data: OrderUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(`/orders/${id}`, data, this.config);
    return response.data as ResponseEntities;
  }

  async closeOrder(id: number): Promise<ResponseEntities> {
    const response = await ApiService.post(`/orders/${id}/close`, {}, this.config);
    return response.data as ResponseEntities;
  }

  async updateStatusData(id: number, data: number): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/orders/${id}`,
      { status: data },
      this.config
    );
    return response.data as ResponseEntities;
  }

  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/orders/${id}`, this.config);
    return response.data as ResponseEntities;
  }
}
