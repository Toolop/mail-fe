import {
  ResponseEcertificateTemplate,
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import { ApiEcertificateService } from "../../../config/api/api";
import { EcertificateRepository } from "../../../domain/interfaces/order/EcertificateRepository";
import {
  ECertificateAttachmentUpdateEntities,
  ECertificateCreateEntities,
  ECertificateCreateWorkflowSpecialEntities,
  ECertificateQueryEntities,
  ECertificateQueryGetWorkflowEntities,
  ECertificateTemplateQueryEntities,
} from "../../../domain/entities/order/EcertificateEntities";

export class EcertificateRepositoryImpl implements EcertificateRepository {
  async getWorkflowEcertificate(
    data: ECertificateQueryGetWorkflowEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiEcertificateService.post(
      `/ecerapi_getworkflow`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  }
  async postEcertificateWorkflow(
    data: ECertificateCreateWorkflowSpecialEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiEcertificateService.post(
      `/ecerapi_createsertifikatspesial`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  }

  async getDetailCertificate(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiEcertificateService.post(
      `/ecerapi_getdetailcertificate`,
      { id_sertifikat: id }
    );
    return response.data;
  }
  async postCertificate(
    data: ECertificateCreateEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiEcertificateService.post(
      `/ecerapi_createsertifikat`,
      data
    );
    return response.data;
  }
  async getSkemaData(
    data: ECertificateQueryEntities
  ): Promise<ResponseEntities> {
    const response = await ApiEcertificateService.post(
      `/ecerapi_getskemadata`,
      data
    );
    return response.data;
  }
  async getTemplate(
    data: ECertificateTemplateQueryEntities
  ): Promise<ResponseEcertificateTemplate> {
    const response = await ApiEcertificateService.post(
      `/ecerapi_gettemplate`,
      data
    );
    return response.data;
  }
  async postAttachmentEcertificate(
    data: ECertificateAttachmentUpdateEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiEcertificateService.post(
      `/ecerapi_uploadattachment`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  }
}
