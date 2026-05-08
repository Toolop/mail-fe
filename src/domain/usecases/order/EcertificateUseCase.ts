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
import { EcertificateRepository } from "../../interfaces/order/EcertificateRepository";

export class ECertificateUseCase {
  constructor(private repository: EcertificateRepository) {}
  async GetSkemaData(
    data: ECertificateQueryEntities
  ): Promise<ResponseEntities> {
    return this.repository.getSkemaData(data);
  }
  async GetTemplate(
    data: ECertificateTemplateQueryEntities
  ): Promise<ResponseEcertificateTemplate> {
    return this.repository.getTemplate(data);
  }
  async PostTemplate(
    data: ECertificateCreateEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.repository.postCertificate(data);
  }
  async GetDetailCertificate(id: number): Promise<ResponseEntitiesDetail> {
    return this.repository.getDetailCertificate(id);
  }
  async PostAttachmentECertificate(
    data: ECertificateAttachmentUpdateEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.repository.postAttachmentEcertificate(data);
  }
  async GetWorkflowEcertificate(
    data: ECertificateQueryGetWorkflowEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.repository.getWorkflowEcertificate(data);
  }
  async PostEcertificateWorkflow(
    data: ECertificateCreateWorkflowSpecialEntities
  ): Promise<ResponseEntitiesDetail> {
    return this.repository.postEcertificateWorkflow(data);
  }
}
