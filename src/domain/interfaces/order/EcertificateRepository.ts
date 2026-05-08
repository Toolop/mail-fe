import {
  ResponseEcertificateTemplate,
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../entities/global/ResponseEntities";

import {
  ECertificateAttachmentUpdateEntities,
  ECertificateCreateEntities,
  ECertificateCreateWorkflowSpecialEntities,
  ECertificateQueryEntities,
  ECertificateQueryGetWorkflowEntities,
  ECertificateTemplateQueryEntities,
} from "../../entities/order/EcertificateEntities";

export interface EcertificateRepository {
  getSkemaData(query: ECertificateQueryEntities): Promise<ResponseEntities>;
  getTemplate(
    data: ECertificateTemplateQueryEntities
  ): Promise<ResponseEcertificateTemplate>;
  postCertificate(
    data: ECertificateCreateEntities
  ): Promise<ResponseEntitiesDetail>;
  getDetailCertificate(id: number): Promise<ResponseEntitiesDetail>;
  postAttachmentEcertificate(
    data: ECertificateAttachmentUpdateEntities
  ): Promise<ResponseEntitiesDetail>;
  getWorkflowEcertificate(
    data: ECertificateQueryGetWorkflowEntities
  ): Promise<ResponseEntitiesDetail>;
  postEcertificateWorkflow(
    data: ECertificateCreateWorkflowSpecialEntities
  ): Promise<ResponseEntitiesDetail>;
}
