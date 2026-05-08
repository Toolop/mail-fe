import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import { CertificateSkemaCreateEntities, CertificateSkemaQueryEntities, CertificateSkemaUpdateEntities } from "../../entities/order/CertificateSkemaEntities";

export interface CertificateSkemaRepository {
    getCertificateSkemaData(query: CertificateSkemaQueryEntities): Promise<ResponseEntities>;
    postCertificateSkemaData(data: CertificateSkemaCreateEntities): Promise<ResponseEntities>;
    deleteCertificateSkemaData(id: number): Promise<ResponseEntities>;
    getDetailCertificateSkemaData(id: number): Promise<ResponseEntities>;
    updateCertificateSkema(id: number | undefined, data: CertificateSkemaUpdateEntities): Promise<ResponseEntities>;
}
