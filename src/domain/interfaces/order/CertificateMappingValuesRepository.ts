import { CertificateMappingValuesCreateEntities, CertificateMappingValuesUpdateEntities } from './../../entities/order/CertificateMappingValueEntities';
import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { CertificateMappingValuesQueryEntities } from "../../entities/order/CertificateMappingValueEntities";

export interface CertificateMappingValuesRepository {
    getCertificateSkemaData(query: CertificateMappingValuesQueryEntities): Promise<ResponseEntities>;
    postCertificateSkemaData(data: CertificateMappingValuesCreateEntities): Promise<ResponseEntities>;
    deleteCertificateSkemaData(id: number): Promise<ResponseEntities>;
    getDetailCertificateSkemaData(id: number): Promise<ResponseEntities>;
    updateCertificateSkema(id: number, data: CertificateMappingValuesUpdateEntities): Promise<ResponseEntities>;
}
