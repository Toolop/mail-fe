import { useEffect, useState } from "react";
import { EcertificateRepositoryImpl } from "../../../data/repositories/order/EcertificateRepositoryImpl";
import { CertificateDataViewRepositoryImpl } from "../../../data/repositories/order/CertificateDataViewRepositoryImpl";
import {
  ECertificateAttachmentUpdateEntities,
  ECertificateCreateEntities,
  ECertificateCreateWorkflowSpecialEntities,
  ECertificateEntities,
  ECertificateSkemaDataEntities,
  ECertificateTemplateQueryEntities,
} from "../../../domain/entities/order/EcertificateEntities";
import { ECertificateUseCase } from "../../../domain/usecases/order/EcertificateUseCase";
import { CertificateDataViewUseCase } from "../../../domain/usecases/order/CertificateDataViewUseCase";
import { ErrorHandlingUtils } from "../../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../../data/utils/success_handling_utils";
import { useNavigate } from "react-router-dom";

export const EcertificateHooks = (kode_subportofolio?: string) => {
  const ecertifiacetRepository = new EcertificateRepositoryImpl();
  const ecertificateUseCase = new ECertificateUseCase(ecertifiacetRepository);
  const certificateDataViewRepository = new CertificateDataViewRepositoryImpl();
  const certificateDataViewUseCase = new CertificateDataViewUseCase(
    certificateDataViewRepository
  );
  const [dataEcertificate, setData] = useState<ECertificateEntities[]>([]);
  const [change, setChange] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingEcertificate, setLoadingEcertificate] = useState<boolean>(true);
  const [dataSkemaDetail, setDataSkema] =
    useState<ECertificateSkemaDataEntities>();
  const navigate = useNavigate();

  useEffect(() => {
    if (kode_subportofolio) {
      fetchData();
    } else {
      setLoadingEcertificate(false);
    }
  }, [change, kode_subportofolio]);

  const fetchData = async () => {
    if (!kode_subportofolio) {
      setError("Invalid or missing kode_subportofolio");
      setLoadingEcertificate(false);
      return;
    }
    try {
      const response = await ecertificateUseCase.GetSkemaData({
        kode_subportofolio,
      });
      setData(response.data);
    } catch (error) {
      setError("Failed to fetch data");
    } finally {
      setLoadingEcertificate(false);
    }
  };

  const fetchSkemaData = async (data: ECertificateTemplateQueryEntities) => {
    setLoadingEcertificate(true);
    await ecertificateUseCase
      .GetTemplate(data)
      .then((response) => {
        if (typeof response.data === "string") {
          ErrorHandlingUtils({
            status: response.data,
            message: `Drafter: ${response.status_drafter},  Approver: ${response.status_approver}, Reviewer: ${response.status_reviewer}`,
          });
        } else {
          setDataSkema(response.data);
        }
      })
      .catch((err) => {
        if (err.code === "ECONNABORTED") {
          ErrorHandlingUtils({
            status: "Pengmabilan gagal",
            message: "Request timed out. Please try again later.",
          });
        } else {
          ErrorHandlingUtils(err.response.data);
        }
        setError("Failed to fetch data");
      })
      .finally(() => {
        setLoadingEcertificate(false);
      });
  };

  const postCertificate = async (
    data: ECertificateCreateEntities,
    onSubmitId: number
  ) => {
    try {
      setLoadingEcertificate(true);

      // First: Post the certificate template
      const response = await ecertificateUseCase.PostTemplate(data);
      if (response.status == "error") {
        return ErrorHandlingUtils({
          status: response.status,
          message: response.data,
        });
      }
      // Second: Create certificate data view using response from first call
      const certificateDataResponse =
        await certificateDataViewUseCase.CreateCertificateDataView({
          onSubmitId: onSubmitId,
          certificateId: response.data.id_sertifikat,
        });

      SuccessHandlingUtils({
        status: certificateDataResponse.status,
        message: certificateDataResponse.message,
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      ErrorHandlingUtils({
        status: "failed",
        message: err.response.data.message || "An error occurred",
      });
      setError(err.response.data.message || "An unexpected error occurred");
    } finally {
      setLoadingEcertificate(false);
      navigate(-1);
    }
  };

  const postAttachment = async (data: ECertificateAttachmentUpdateEntities) => {
    try {
      setLoadingEcertificate(true);
      const response = await ecertificateUseCase.PostAttachmentECertificate(
        data
      );
      if (response.status == "error") {
        return ErrorHandlingUtils({
          status: response.status,
          message: response.data,
        });
      }

      SuccessHandlingUtils({
        status: response.status,
        message: response.message,
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      ErrorHandlingUtils({
        status: "failed",
        message: err.response.data.message || "An error occurred",
      });
      setError(err.response.data.message || "An unexpected error occurred");
    } finally {
      setLoadingEcertificate(false);
    }
  };

  const postCertificateSpecialWorkflow = async (
    data: ECertificateCreateWorkflowSpecialEntities,
    onSubmitId: number
  ) => {
    try {
      setLoadingEcertificate(true);

      // First: Post the certificate template
      const response = await ecertificateUseCase.PostEcertificateWorkflow(data);
      if (response.status == "error") {
        return ErrorHandlingUtils({
          status: response.status,
          message: response.data,
        });
      }
      // Second: Create certificate data view using response from first call
      const certificateDataResponse =
        await certificateDataViewUseCase.CreateCertificateDataView({
          onSubmitId: onSubmitId,
          certificateId: response.data.id_sertifikat,
        });

      SuccessHandlingUtils({
        status: certificateDataResponse.status,
        message: certificateDataResponse.message,
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      ErrorHandlingUtils({
        status: "failed",
        message: err.response.data.message || "An error occurred",
      });
      setError(err.response.data.message || "An unexpected error occurred");
    } finally {
      setLoadingEcertificate(false);
      navigate(-1);
    }
  };

  return {
    dataEcertificate,
    loadingEcertificate,
    error,
    setChange,
    fetchSkemaData,
    dataSkemaDetail,
    postCertificate,
    postAttachment,
    postCertificateSpecialWorkflow,
  };
};
