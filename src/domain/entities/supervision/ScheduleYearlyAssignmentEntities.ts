import { UserEntities } from "../user/UserEntities";
import { ScheduleAssignmentEntities } from "./ScheduleAssignmentEntities";

// -- For Backend --
export interface ScheduleYearlyAssignmentEntities {
  id: number;
  scheduleGeneralId: number;
  userId: number;
  User: UserEntities;
}

export interface ScheduleYearlyAssignmentEntitiesCreateUpdateEntities {
  scheduleGeneralId: number;
  userId: number;
}

export const ScheduleYearlyAssignmentMap = (
  backendData: ScheduleYearlyAssignmentEntities[]
): ScheduleAssignmentEntities[] => {
  return backendData.map((item) => ({
    id: item.id,
    scheduleId: item.scheduleGeneralId,
    userId: item.userId,
    User: item.User,
  }));
};