import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";
import {
  OrderCreateEntities,
  OrderERPQueryEntities,
  OrderQueryEntities,
  OrderUpdateEntities,
} from "../../entities/order/OrderEntities";
import { OrderRepository } from "../../interfaces/order/OrderRepository";

export class OrderUseCase {
  constructor(private repository: OrderRepository) {}

  async getDataOrder(query: OrderQueryEntities): Promise<ResponseEntities> {
    return this.repository.getData(query);
  }
  async CreateOrder(data: OrderCreateEntities): Promise<ResponseEntities> {
    return this.repository.postData(data);
  }
  async UpdateOrder(
    id: number | undefined,
    data: OrderUpdateEntities
  ): Promise<ResponseEntities> {
    return this.repository.updateData(id, data);
  }
  async CloseOrder(
    id: number | undefined
  ): Promise<ResponseEntities> {
    return this.repository.closeOrder(id);
  }
  async UpdateStatusOrder(id: number, data: number): Promise<ResponseEntities> {
    return this.repository.updateStatusData(id, data);
  }
  async DeleteOrder(id: number): Promise<ResponseEntities> {
    return this.repository.deleteData(id);
  }
  async GetDetailOrderERP(
    query: OrderERPQueryEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.repository.getDataERP(query);
  }
}
