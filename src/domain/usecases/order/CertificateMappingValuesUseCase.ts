import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { CertificateMappingValuesCreateEntities, CertificateMappingValuesQueryEntities, CertificateMappingValuesUpdateEntities } from "../../entities/order/CertificateMappingValueEntities";
import { CertificateMappingValuesRepository } from "../../interfaces/order/CertificateMappingValuesRepository";

export class CertificateMappingValuesUseCase {
    constructor(private repository: CertificateMappingValuesRepository) { }
    async getDataCertificateMappingValues(query: CertificateMappingValuesQueryEntities): Promise<ResponseEntities> {
        return this.repository.getCertificateSkemaData(query);
    }
    async CreateCertificateMappingValues(data: CertificateMappingValuesCreateEntities): Promise<ResponseEntities> {
        return this.repository.postCertificateSkemaData(data);
    }
    async UpdateCertificateMappingValues(
        id: number,
        data: CertificateMappingValuesUpdateEntities
    ): Promise<ResponseEntities> {
        return this.repository.updateCertificateSkema(id, data);
    }
    async GetDetailCertificateMappingValues(id: number): Promise<ResponseEntities> {
        return this.repository.getDetailCertificateSkemaData(id);
    }
    async DeleteCertificateMappingValues(id: number): Promise<ResponseEntities> {
        return this.repository.deleteCertificateSkemaData(id);
    }
}
