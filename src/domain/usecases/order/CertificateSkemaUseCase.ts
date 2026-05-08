import { ResponseEntities, ResponseEntitiesDetail } from "../../entities/global/ResponseEntities";
import { CertificateSkemaCreateEntities, CertificateSkemaQueryEntities, CertificateSkemaUpdateEntities } from "../../entities/order/CertificateSkemaEntities";
import { CertificateSkemaRepository } from "../../interfaces/order/CertificateSkemaRepository";

export class CertificateSkemaUseCase {
    constructor(private repository: CertificateSkemaRepository) { }
    async getDataCertificateSkema(query: CertificateSkemaQueryEntities): Promise<ResponseEntities> {
        return this.repository.getCertificateSkemaData(query);
    }
    async CreateCertificateSkema(data: CertificateSkemaCreateEntities): Promise<ResponseEntitiesDetail> {
        return this.repository.postCertificateSkemaData(data);
    }
    async UpdateCertificateSkema(
        id: number | undefined,
        data: CertificateSkemaUpdateEntities
    ): Promise<ResponseEntitiesDetail> {
        return this.repository.updateCertificateSkema(id, data);
    }
    async GetDetailCertificateSkema(id: number): Promise<ResponseEntitiesDetail> {
        return this.repository.getDetailCertificateSkemaData(id);
    }
    async DeleteCertificateSkema(id: number): Promise<ResponseEntitiesDetail> {
        return this.repository.deleteCertificateSkemaData(id);
    }
}
