import { QueryEntities } from "../global/QueryEntities";

export class AttachmentEntities {
  constructor(
    public id: number,
    public name: string,
    public file: string,
    public size: number,
    public filePDF: string,
    public version: number | null,
    public createdAt: Date | null,
    public updatedAt: Date | null,
    public isDelete: boolean | null,
    public onSubmitId: number | null
  ) {}
}
export class AttachmentCreateEntities {
  constructor(
    public name: string,
    public file: string,
    public filePDF: string,
    public size: number,
    public version: number | null,
    public createdAt: Date | null,
    public updatedAt: Date | null,
    public isDelete: boolean | null,
    public onSubmitId: number | null
  ) {}
}
export class AttachmentGenerateEntities {
  constructor(public value: boolean) {}
}
export interface queryAttachmentEntities extends QueryEntities {
  jasa: string | undefined;
}

export class AttachmentQueryEntities extends QueryEntities {
  constructor(
    page: number,
    limit: number,
    search: string,
    public jasa: string | null
  ) {
    super(page, limit, search);
  }
}
