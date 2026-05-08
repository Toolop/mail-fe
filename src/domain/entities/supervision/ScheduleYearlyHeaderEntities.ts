import { QueryEntities } from "../global/QueryEntities";
import { StatusEntities } from "../master/StatusEntities";
import { ScheduleYearlyEntities } from "./ScheduleYearlyEntities";

export interface ScheduleYearlyHeaderEntities {
  id: number;
  unitId: number;
  unitName: string;
  year: number;
  Status?: StatusEntities | null;
  ScheduleGeneral: ScheduleYearlyEntities[];
}

export interface ScheduleYearlyHeaderUpdateEntities {
  unitId?: number;
  unitName?: string;
  year?: number;
  statusId?: number | null;
}

export interface ScheduleYearlyHeaderQueryEntities extends QueryEntities {
  unitId?: number;
  year?: number;
}