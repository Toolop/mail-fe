import { QueryEntities } from "../global/QueryEntities";
import { SubSidebarEntities } from "./SubSidebarEntities";

export class SidebarEntities {
  constructor(
    public id: number,
    public name: string,
    public icon: string,
    public path: number,
    public link: number,
    public subSidebar: SubSidebarEntities[]
  ) {}
}

export class SidebarQueryEntities extends QueryEntities {
  constructor(
    public page: number | undefined,
    public limit: number | undefined,
    public search: string | undefined,
    public viewed: boolean | undefined,
    public roleId: number | undefined
  ) {
    super(page, limit, search);
  }
}
