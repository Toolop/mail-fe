import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import {
  OrderJasaCreateEntities,
  OrderJasaQueryEntities,
} from "../../entities/order/OrderJasaEntities";

export interface OrderJasaRepository {
  getData(query: OrderJasaQueryEntities): Promise<ResponseEntities>;
  postData(data: OrderJasaCreateEntities): Promise<ResponseEntities>;
  updateData(
    id: number | undefined,
    data: OrderJasaCreateEntities
  ): Promise<ResponseEntities>;
  updateStatusData(id: number, data: number): Promise<ResponseEntities>;
  deleteData(id: number): Promise<ResponseEntities>;
}
