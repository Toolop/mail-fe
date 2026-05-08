import { UserEntities } from "../user/UserEntities";
import { ScheduleAssignmentEntities } from "./ScheduleAssignmentEntities";

// -- For Backend --
export interface ScheduleMonthlyAssignmentEntities {
  id: number;
  scheduleDetailId: number;
  userId: number;
  User: UserEntities;
}

export interface ScheduleMonthlyAssignmentEntitiesCreateUpdateEntities {
  scheduleDetailId: number;
  userId: number;
}

export const ScheduleMonthlyAssignmentMap = (
  backendData: ScheduleMonthlyAssignmentEntities[]
): ScheduleAssignmentEntities[] => {
  return backendData.map((item) => ({
    id: item.id,
    scheduleId: item.scheduleDetailId,
    userId: item.userId,
    User: item.User,
  }));
};
