import { ResponseEntities } from "../../entities/global/ResponseEntities";
import {
  CertificateDataViewCreateEntities,
  CertificateDataViewQueryEntities,
  CertificateDataViewUpdateEntities,
} from "../../entities/order/CertificateDataViewEntities";

export interface CertificateDataViewRepository {
  getCertificateDataViewData(
    query: CertificateDataViewQueryEntities
  ): Promise<ResponseEntities>;
  postCertificateDataViewData(
    data: CertificateDataViewCreateEntities
  ): Promise<ResponseEntities>;
  deleteCertificateDataViewData(id: number): Promise<ResponseEntities>;
  getDetailCertificateDataViewData(id: number): Promise<ResponseEntities>;
  updateCertificateDataView(
    id: number | undefined,
    data: CertificateDataViewUpdateEntities
  ): Promise<ResponseEntities>;
}
