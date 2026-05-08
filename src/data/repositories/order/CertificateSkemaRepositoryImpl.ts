import { configToken } from "./../../utils/token";
import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import {
  CertificateSkemaQueryEntities,
  CertificateSkemaCreateEntities,
  CertificateSkemaUpdateEntities,
} from "../../../domain/entities/order/CertificateSkemaEntities";
import { CertificateSkemaRepository } from "../../../domain/interfaces/order/CertificateSkemaRepository";

export class CertificateSkemaRepositoryImpl
  implements CertificateSkemaRepository
{
  async getCertificateSkemaData(
    query: CertificateSkemaQueryEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/certificate-skema?search=${query.search}&page=${query.page}&limit=${query.limit}&menuId=${query.menuId}`,
      configToken
    );
    return response.data;
  }
  async postCertificateSkemaData(
    data: CertificateSkemaCreateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.post(
      `/certificate-skema`,
      data,
      configToken
    );
    return response.data;
  }
  async deleteCertificateSkemaData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(
      `/certificate-skema/${id}`,
      configToken
    );
    return response.data;
  }
  async getDetailCertificateSkemaData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/certificate-skema/${id}`,
      configToken
    );
    return response.data;
  }
  async updateCertificateSkema(
    id: number,
    data: CertificateSkemaUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/certificate-skema/${id}`,
      data,
      configToken
    );
    return response.data;
  }
}
