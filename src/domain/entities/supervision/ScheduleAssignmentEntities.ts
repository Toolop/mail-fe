import { UserEntities } from "../user/UserEntities";

// -- For Frontend --
export interface ScheduleAssignmentEntities {
  id: number;
  scheduleId: number;
  userId: number;
  User: UserEntities;
}

export interface ScheduleAssignmentCreateUpdateEntities {
  scheduleId: number;
  userId: number;
}