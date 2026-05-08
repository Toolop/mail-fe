import { QueryEntities } from "../global/QueryEntities";
import { UserEntities } from "../user/UserEntities";

export class LogMenuEntities {
  constructor(
    public id: number,
    public commit: string,
    public createdAt: string,
    public updatedAt: string,
    public userId: number,
    public User: UserEntities,
    public message: string,
    public menuId: number
  ) { }
}

export class LogMenuCreateEntities {
  constructor(
    public commit: string,
    public userId: number,
    public menuId: number,
    public message: string
  ) { }
}

export class LogMenuQueryEntities extends QueryEntities {
  constructor(public search: string, public menuId: number, page: number, limit: number) { super(page, limit, search); }
}
