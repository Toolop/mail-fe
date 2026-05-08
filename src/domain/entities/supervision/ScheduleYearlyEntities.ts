import { getMonthNameUtils } from "../../../data/utils/date_format_utils";
import { PageDataEntities } from "../global/PageDataEntities";
import { QueryEntities } from "../global/QueryEntities";
import { JasaEntities } from "../master/JasaEntities";
import { ScheduleYearlyAssignmentEntities } from "./ScheduleYearlyAssignmentEntities";

export interface ScheduleYearlyEntities {
  id: number;
  month: number;
  note?: string | null;
  Jasa?: JasaEntities | null;
  ScheduleGeneralAssignment: ScheduleYearlyAssignmentEntities[];
}

export interface ScheduleYearlyCreateEntities {
  month: number;
  jasaCode?: string;
  userIds?: number[];
}

export interface ScheduleYearlyUpdateEntities {
  month?: number;
  note?: string | null;
  jasaCode?: string;
  userIds?: number[];
}

export interface ScheduleYearlyCreateUpdateEntities {
  id?: number;
  month: number;
  note?: string | null;
  jasaCode?: string;
  userIds?: number[];
}

export interface ScheduleYearlyQueryEntities extends QueryEntities {
  headerId?: number;
}

export const ScheduleYearlyPageMetadata = {
  name: "Supervisi",
  path: "supervisi-tahunan",
  slug: "jadwal tahunan",
} as PageDataEntities;

export const ScheduleYearlyTableColumns = [
  {
    header: "Portofolio Jasa",
    accessor: "Jasa.ATTRIBUTE3",
  },
  {
    header: "Bulan",
    accessor: "month",
    formatter: getMonthNameUtils,
  },
  {
    header: "Pelaksana",
    type: "map",
    accessor: "ScheduleGeneralAssignment",
    accessor2: "User.name",
  },
  {
    header: "Keterangan",
    accessor: "note",
  }
];