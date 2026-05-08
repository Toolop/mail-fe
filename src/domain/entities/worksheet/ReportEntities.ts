import { QueryEntities } from "../global/QueryEntities";

export class ReportEntities {
  constructor(
    public id: number,
    public name: string,
    public file: string,
    public size: number,
    public version: number | null,
    public createdAt: Date | null,
    public updatedAt: Date | null,
    public isDelete: boolean | null,
    public onSubmitId: number | null
  ) {}
}
export class ReportCreateEntities {
  constructor(
    public name: string,
    public file: string,
    public size: number,
    public version: number | null,
    public createdAt: Date | null,
    public updatedAt: Date | null,
    public isDelete: boolean | null,
    public onSubmitId: number | null
  ) {}
}
export class ReportGenerateEntities {
  constructor(public value: boolean) {}
}
export interface queryReportEntities extends QueryEntities {
  jasa: string | undefined;
}

export class ReportQueryEntities extends QueryEntities {
  constructor(
    page: number,
    limit: number,
    search: string,
    public jasa: string | null
  ) {
    super(page, limit, search);
  }
}
