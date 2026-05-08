import { QuerySidebarEntities } from "../master/QuerySidebarEntities";
import { SidebarEntities } from "./SidebarEntitites";

export interface RoleSidebarEntities {
  id: number;
  Sidebar: SidebarEntities;
  sidebarId: number;
  QuerySidebar: QuerySidebarEntities | null;
  querySidebarId: number | null;
  roleId: number;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
  validate: boolean;
  approve: boolean;
}

export interface RoleSidebarCreateOrUpdateEntities {
  sidebarId: number;
  querySidebarId: number | null;
  roleId: number;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
  validate: boolean;
  approve: boolean;
}

export interface RoleSidebarDetailedEntities {
  id: number;
  sidebarId: number;
  querySidebarId: number | null;
  roleId: number;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
  validate: boolean;
  approve: boolean;
  Sidebar: SidebarEntities;
}

export const RoleSidebarColumns = [
  { header: "ID", accessor: "id" },
  { header: "Role", accessor: "name" },
  { header: "Permission", accessor: "id", type: "url" },
];

export interface RoleSidebarAccessType {
  label: string;
  accessor: string;
}

export const RoleSidebarAccessTypes = [
  { label: "Read", accessor: "read" },
  { label: "Create", accessor: "create" },
  { label: "Update", accessor: "update" },
  { label: "Delete", accessor: "delete" },
  { label: "Validate", accessor: "validate" },
  { label: "Approve", accessor: "approve" },
];
