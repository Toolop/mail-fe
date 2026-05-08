import { QueryEntities } from "../global/QueryEntities";

export class CertificateDataViewEntities {
  constructor(
    public id: number,
    public onSubmitId: number,
    public certificateId: number
  ) {}
}

export class CertificateDataViewCreateEntities {
  constructor(public onSubmitId: number, public certificateId: number) {}
}

export class CertificateDataViewUpdateEntities {
  constructor(public onSubmitId: number, public certificateId: number) {}
}

export class CertificateDataViewQueryEntities extends QueryEntities {
  constructor(
    public onSubmitId: number,
    public page: number,
    limit: number,
    search: string
  ) {
    super(page, limit, search);
  }
}
