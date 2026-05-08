import { RoleEntities } from "./RoleEntities";

export class RoleUserEntities {
  constructor(
    public id: number,
    public userId: number,
    public roleId: number,
    public Role: RoleEntities
  ) {}
}
export class RoleUserCreateEntities {
  constructor(public userId: number, public roleId: number) {}
}

export interface RoleUserDetailEntities {
  id: number;
  userId: number;
  roleId: number;
  Role: RoleEntities;
}
