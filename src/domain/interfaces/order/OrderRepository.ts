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

export interface OrderRepository {
  getData(query: OrderQueryEntities): Promise<ResponseEntities>;
  postData(data: OrderCreateEntities): Promise<ResponseEntities>;
  updateData(
    id: number | undefined,
    data: OrderUpdateEntities
  ): Promise<ResponseEntities>;
  closeOrder(id: number | undefined): Promise<ResponseEntities>;
  updateStatusData(id: number, data: number): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
  getDataERP(query: OrderERPQueryEntities): Promise<ResponseEntitiesDetail>;
}
