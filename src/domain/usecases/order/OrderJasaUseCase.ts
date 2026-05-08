import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { OrderJasaCreateEntities, OrderJasaQueryEntities, OrderJasaUpdateEntities } from "../../entities/order/OrderJasaEntities";
import { OrderJasaRepository } from "../../interfaces/order/OrderJasaRepository";

export class OrderJasaUseCase {
    constructor(private repository: OrderJasaRepository) { }

    async getDataOrderJasa(query: OrderJasaQueryEntities): Promise<ResponseEntities> {
        return this.repository.getData(query);
    }
    async CreateOrderJasa(data: OrderJasaCreateEntities): Promise<ResponseEntities> {
        return this.repository.postData(data);
    }
    async UpdateOrderJasa(
        id: number | undefined,
        data: OrderJasaUpdateEntities
    ): Promise<ResponseEntities> {
        return this.repository.updateData(id, data);
    }

    async UpdateStatusOrderJasa(id: number, data: number): Promise<ResponseEntities> {
        return this.repository.updateStatusData(id, data);
    }
    async DeleteOrderJasa(id: number): Promise<ResponseEntities> {
        return this.repository.deleteData(id);
    }
}
