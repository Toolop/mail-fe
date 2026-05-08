import { ResponseEntities } from "../../entities/global/ResponseEntities";
import {
  CertificateDataViewCreateEntities,
  CertificateDataViewQueryEntities,
  CertificateDataViewUpdateEntities,
} from "../../entities/order/CertificateDataViewEntities";
import { CertificateDataViewRepository } from "../../interfaces/order/CertificateDataViewRepository";

export class CertificateDataViewUseCase {
  constructor(private repository: CertificateDataViewRepository) {}
  async GetDataCertificateDataView(
    query: CertificateDataViewQueryEntities
  ): Promise<ResponseEntities> {
    return this.repository.getCertificateDataViewData(query);
  }
  async CreateCertificateDataView(
    data: CertificateDataViewCreateEntities
  ): Promise<ResponseEntities> {
    return this.repository.postCertificateDataViewData(data);
  }
  async UpdateCertificateDataView(
    id: number,
    data: CertificateDataViewUpdateEntities
  ): Promise<ResponseEntities> {
    return this.repository.updateCertificateDataView(id, data);
  }
  async GetDetailCertificateDataView(id: number): Promise<ResponseEntities> {
    return this.repository.getDetailCertificateDataViewData(id);
  }
  async DeleteCertificateDataView(id: number): Promise<ResponseEntities> {
    return this.repository.deleteCertificateDataViewData(id);
  }
}
