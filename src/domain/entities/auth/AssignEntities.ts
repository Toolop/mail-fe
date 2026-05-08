import { QueryEntities } from "../global/QueryEntities";
import { OrderJasaEntities } from "../order/OrderJasaEntities";
import { UserEntities } from "../user/UserEntities";

export class AssignEntities {
  constructor(
    public id: number,
    public userId: number,
    public orderJasaId: number,
    public User: UserEntities,
    public OrderJasa: OrderJasaEntities[]
  ) {}
}

export class AssignCreateEntities {
  constructor(
    public page: number,
    public userId: number,
    public orderJasaId: number
  ) {}
}

export class AssignQueryEntities extends QueryEntities {
  constructor(
    page: number | undefined,
    limit: number | undefined,
    search: string | undefined,
    public userId: number | undefined,
    public orderJasaId: number | undefined
  ) {
    super(page, limit, search);
  }
}

export const AssignColumn = [{ header: "Nama Type Menu", accessor: "name" }];
