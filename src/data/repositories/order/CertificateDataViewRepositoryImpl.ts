import { configToken } from "../../utils/token";
import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { CertificateDataViewRepository } from "../../../domain/interfaces/order/CertificateDataViewRepository";
import {
  CertificateDataViewQueryEntities,
  CertificateDataViewCreateEntities,
  CertificateDataViewUpdateEntities,
} from "../../../domain/entities/order/CertificateDataViewEntities";

export class CertificateDataViewRepositoryImpl
  implements CertificateDataViewRepository
{
  async getCertificateDataViewData(
    query: CertificateDataViewQueryEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/certificate-data-view?search=${query.search}&page=${query.page}&limit=${query.limit}&onSubmitId=${query.onSubmitId}`,
      configToken
    );
    return response.data;
  }

  async postCertificateDataViewData(
    data: CertificateDataViewCreateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.post(
      `/certificate-data-view`,
      data,
      configToken
    );
    return response.data;
  }
  async deleteCertificateDataViewData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(
      `/certificate-data-view/${id}`,
      configToken
    );
    return response.data;
  }
  async getDetailCertificateDataViewData(
    id: number
  ): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/certificate-data-view/${id}`,
      configToken
    );
    return response.data;
  }
  async updateCertificateDataView(
    id: number | undefined,
    data: CertificateDataViewUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/certificate-data-view/${id}`,
      data,
      configToken
    );
    return response.data;
  }
}
