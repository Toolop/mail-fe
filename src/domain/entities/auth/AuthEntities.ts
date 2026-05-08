import { RoleEntities } from "../user/RoleEntities";

export interface AuthEntities {
  id: number;
  name: string;
  email: string;
  npp: string | null;
  KODE_SUBPORTOFOLIO: string | null;
  orgId: number | null;
  unitId: number | null;
  unitKerja: string | null;
  phoneNumber: string | null;
  signature: string | null;
  activeRole: RoleEntities | null;
  roles: any[];
}