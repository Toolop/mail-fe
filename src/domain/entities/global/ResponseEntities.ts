/* eslint-disable @typescript-eslint/no-explicit-any */
import { PagingEntities } from "./PagingEntities";

export class ResponseEntities {
  constructor(
    public status: string,
    public data: any[],
    public paging: PagingEntities,
    public message: string
  ) {}
}

export class ResponseEntitiesDetail {
  constructor(
    public status: string,
    public data: any,
    public paging: PagingEntities,
    public message: string
  ) {}
}

export class ResponseEcertificateTemplate {
  constructor(
    public status: string,
    public data: any,
    public code: string,
    public status_drafter: string,
    public status_reviewer: string,
    public status_approver: string
  ) {}
}
