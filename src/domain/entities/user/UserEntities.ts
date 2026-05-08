import { RoleEntities } from "./RoleEntities";
import { RoleUserEntities } from "./RoleUserEntities";

export class UserEntities {
  constructor(
    public id: number,
    public name: string,
    public email: string,
    public status: number,
    public kodeSubPortofolio: string | null,
    public roleUser: RoleUserEntities[]
  ) {}
}
export class UserCreateEntities {
  constructor(
    public email: string,
    public name: string,
    public password: string,
    public status: number | null,
    public signature: string | null,
    public unitId: string | null,
    public KODE_SUBPORTOFOLIO: string | null,
    public npp: string | null,
    public roles: RoleEntities[]
  ) {}
}

export class UserUpdateEntities {
  constructor(
    public email: string,
    public name: string,
    public password: string,
    public status: number | null,
    public signature: string | null,
    public unitId: string | null,
    public KODE_SUBPORTOFOLIO: string | null,
    public npp: string | null,
    public roles: RoleEntities[]
  ) {}
}

export class UserQueryEntities {
  constructor(
    public page: number,
    public limit: number,
    public search: string
  ) {}
}

export interface UserState {
  loading: boolean;
  users: UserEntities[];
  error: string;
}

export const column = [
  { header: "Name", accessor: "name" },
  { header: "Email", accessor: "email" },
  { header: "Npp", accessor: "npp" },
  { header: "Sub Portofolio", accessor: "SubPortofolio.SUBPORTOFOLIO" },
  { header: "Status", accessor: "status", type: "switch" },
  { header: "Role", accessor: "role", type: "map-role" },
];
