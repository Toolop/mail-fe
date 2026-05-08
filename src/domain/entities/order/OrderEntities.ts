import { QueryEntities } from "../global/QueryEntities";
import { StatusEntities } from "../master/StatusEntities";
import {
  OrderJasaCreateManyEntities,
  OrderJasaEntities,
} from "./OrderJasaEntities";

export class OrderEntities {
  constructor(
    public id: number,
    public noOrder: string,
    public customerName: string,
    public customerNumber: string | null,
    public rekomendasi: string | null,
    public cabang: string | null,
    public OrderJasa: OrderJasaEntities[] | null,
    public status: StatusEntities | null,
    public location: string,
    public tanggalOrder: Date,
    public promisedOrder: Date,
    public pricingDate: Date
  ) {}
}

export class OrderCreateEntities {
  constructor(
    public noOrder: string,
    public customerName: string,
    public customerNumber: string | null,
    public rekomendasi: string | null,
    public cabang: string | null,
    public OrderJasa: OrderJasaCreateManyEntities,
    public location: string,
    public tanggalOrder: Date | null,
    public promisedOrder: Date | null,
    public pricingDate: Date | null
  ) {}
}

export class OrderUpdateEntities {
  constructor(
    public noOrder?: string,
    public customerName?: string,
    public customerNumber?: string | null,
    public rekomendasi?: string | null,
    public cabang?: string | null,
    public OrderJasa?: OrderJasaCreateManyEntities,
    public location?: string,
    public statusId?: number | null,
    public tanggalOrder?: Date | null,
    public promisedOrder?: Date | null,
    public pricingDate?: Date | null
  ) {}
}

export class OrderERPEntities {
  constructor(
    public ORG_ID: string,
    public OPERATING_UNIT: string,
    public SHIP_FROM_ORG_ID: string | null,
    public TGL_ORDER: string | null,
    public CUSTOMER_PO: string | null,
    public ORDER_NUMBER: OrderJasaCreateManyEntities,
    public INVENTORY_ORGANIZATION: string,
    public CUSTOMER_NUMBER: string,
    public CUSTOMER: string,
    public NPWP: string,
    public ALAMAT: string,
    public COUNTRY: string,
    public CONTACT_PERSON: string | null,
    public LINE_NUMBER: string,
    public KODE_JASA: string,
    public QUANTITY: string,
    public ORDER_CREATED_DATE: string,
    public PROMISE_DATE: string,
    public PRICING_DATE: string
  ) {}
}

export class OrderQueryEntities extends QueryEntities {
  constructor(
    page: number,
    limit: number,
    search: string,
    public status: string | null,
    public jasa: string | null
  ) {
    super(page, limit, search);
  }
}
export class OrderERPQueryEntities {
  constructor(public nomor_order: string) {}
}

export const OrderColumn = [
  { header: "No Order", accessor: "noOrder" },
  {
    header: "customer",
    accessor: "customerName",
  },
  {
    header: "cabang",
    accessor: "cabang",
  },

  {
    header: "status",
    accessor: "status",
    accessor2: "name",
    color: "color",
    textColor: "textColor",
    type: "badge",
  },

  {
    header: "Jasa",
    accessor: "OrderJasa",
    accessor2: "jasa",
    url: "noOrder",
    type: "map_order_jasa",
  },
  {
    header: "Close Order",
    accessor: "close order",
    type: "button",
    color: "#008F84",
    textColor: "#ffffff",
    icon: "FaPowerOff",
    iconSet: "fa",
    disableAccessor: "status.canEdit",
    disableFormatter: (value: boolean) => {
      return !value;
    }
  },
];
