import { AssignEntities } from "../auth/AssignEntities";
import { QueryEntities } from "../global/QueryEntities";
import { JasaEntities } from "../master/JasaEntities";
import { OrderEntities } from "./OrderEntities";

export class OrderJasaEntities {
  constructor(
    public id: number,
    public Order: OrderEntities,
    public noOrder: string,
    public jasa: string,
    public Jasa: JasaEntities,
    public Assigned: AssignEntities[]
  ) {}
}

export class OrderJasaCreateManyEntities {
  constructor(public create: OrderJasaCreateEntities[]) {}
}

export class OrderJasaCreateEntities {
  constructor(public jasa: string, public noOrder?: string) {}
}
export class OrderJasaUpdateEntities {
  constructor(public jasa: string, public noOrder: string) {}
}
export class OrderJasaQueryEntities extends QueryEntities {
  constructor(
    page: number,
    limit: number,
    search: string,
    public jasa: string | null,
    public status: string | null
  ) {
    super(page, limit, search);
  }
}

export const OrderJasaColumn = [
  { header: "No Order", accessor: "noOrder" },
  { header: "Jasa", accessor: "jasa" },
  {
    header: "customer",
    accessor: "Order",
    accessor2: "customerName",
    color: "color",
    textColor: "textColor",
    type: "subColumn",
  },
  {
    header: "cabang",
    accessor: "Order",
    accessor2: "cabang",
    color: "color",
    textColor: "textColor",
    type: "subColumn",
  },
  {
    header: "location",
    accessor: "Order",
    accessor2: "location",
    color: "color",
    textColor: "textColor",
    type: "subColumn",
  },
  {
    header: "status",
    accessor: "Order",
    accessor2: "name",
    subAccessor: "status",
    color: "color",
    textColor: "textColor",
    type: "badge",
  },
  { header: "HPL", accessor: "noOrder", type: "url" },
];
