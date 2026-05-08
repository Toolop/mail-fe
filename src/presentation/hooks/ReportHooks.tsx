import { useState } from "react";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ReportRepositoryImpl } from "../../data/repositories/worksheet/ReportRepositoryImpl";
import { ReportUseCase } from "../../domain/usecases/order/ReportUseCase";
import { ReportGenerateEntities } from "../../domain/entities/worksheet/ReportEntities";

export const ReportHooks = () => {
  const reportRepository = new ReportRepositoryImpl();
  const reportUseCase = new ReportUseCase(reportRepository);
  const [successDataReport, setData] = useState("");
  const [change, setChange] = useState(false);
  const [loadingReport, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getReportHooks = async (id: number) => {
    setLoading(true);
    await reportUseCase
      .GetReport(id)
      .then((res) => {
        setData(res.data);
        SuccessHandlingUtils(res);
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
        setError("Failed to delete item");
      })
      .finally(() => {
        setChange(!change);
        setLoading(false);
      });
  };

  const generateReport = async (id: number, data: ReportGenerateEntities) => {
    setLoading(true);
    await reportUseCase
      .GenerateReport(id, data)
      .then((res) => {
        SuccessHandlingUtils(res);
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
        setError("Failed to create item");
      })
      .finally(() => {
        setChange(!change);
        setLoading(false);
      });
  };

  return {
    getReportHooks,
    error,
    loadingReport,
    successDataReport,
    generateReport,
  };
};
