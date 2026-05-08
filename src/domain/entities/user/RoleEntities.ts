import { RoleSidebarEntities } from "./RoleSidebarEntities";

export class RoleEntities {
  constructor(public id: number, public name: string, public rRoleSiderbar: RoleSidebarEntities[]) { }
}
export class RoleCreateUpdateEntities {
  constructor(public name: string) { }
}
