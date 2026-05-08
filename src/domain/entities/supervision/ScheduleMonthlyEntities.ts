import { getMonthNameUtils } from "../../../data/utils/date_format_utils";
import { QueryEntities } from "../global/QueryEntities";
import { StatusEntities } from "../master/StatusEntities";
import { OrderJasaEntities } from "../order/OrderJasaEntities";
import { ScheduleMonthlyAssignmentEntities } from "./ScheduleMonthlyAssignmentEntities";

export interface ScheduleMonthlyEntities {
  id: number;
  unitId: number | null;
  unitName: string | null;
  month: number;
  year: number;
  activity?: string | null;
  note?: string | null;
  Status?: StatusEntities | null;
  OrderJasa?: OrderJasaEntities | null;
  ScheduleDetailAssignment?: ScheduleMonthlyAssignmentEntities[];
}

export interface ScheduleMonthlyCreateEntities {
  unitId?: number | null;
  unitName?: string | null;
  month: number;
  year: number;
  activity?: string | null;
  note?: string | null;
  statusId?: number;
  orderJasaId?: number;
  userIds?: number[];
}

export interface ScheduleMonthlyUpdateEntities {
  unitId?: number | null;
  unitName?: string | null;
  month?: number;
  year?: number;
  activity?: string | null;
  note?: string | null;
  statusId?: number;
  orderJasaId?: number;
  userIds?: number[];
}

export interface ScheduleMonthlyQueryEntities extends QueryEntities {
  unitId?: number;
  year?: number;
  month?: number;
}

export const ScheduleMonthlyTableColumns = [
  {
    header: "Detail",
    accessor: "",
    type: "button",
    icon: "FaEye",
    iconSet: "fa",
    iconWidth: "fit",
  },
  {
    header: "No Order",
    accessor: "OrderJasa.noOrder",
  },
  {
    header: "Portofolio Jasa",
    accessor: "OrderJasa.jasa",
  },
  {
    header: "Status",
    accessor: "Status",
    accessor2: "name",
    color: "color",
    textColor: "textColor",
    type: "badge",
  },
];

export const ScheduleMonthlyDetailColumns = [
  {
    header: "No Order",
    accessor: "OrderJasa.noOrder",
  },
  {
    header: "Pelanggan",
    accessor: "OrderJasa.Order.customerName",
  },
  {
    header: "Lokasi",
    accessor: "OrderJasa.Order.location",
  },
  {
    header: "Portofolio Jasa",
    accessor: "OrderJasa.jasa",
  },
  {
    header: "Status",
    accessor: "Status",
    accessor2: "name",
    color: "color",
    textColor: "textColor",
    type: "badge",
  },
  {
    header: "Periode",
    type: "custom-combine-2",
    accessor: "month",
    formatter: getMonthNameUtils,
    accessor2: "year",
  },
  {
    header: "Kegiatan",
    accessor: "activity",
  },
  {
    header: "Pelaksana",
    type: "map",
    accessor: "ScheduleDetailAssignment",
    accessor2: "User.name",
  },
  {
    header: "Keterangan",
    accessor: "note",
  },
];
