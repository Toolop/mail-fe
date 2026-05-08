import { useState, useEffect } from "react";
import { EcertificateRepositoryImpl } from "../../../data/repositories/order/EcertificateRepositoryImpl";
import { ECertificateUseCase } from "../../../domain/usecases/order/EcertificateUseCase";
import { EcertificateWorkflowDetail } from "../../../domain/entities/order/EcertificateEntities";
import { useSelector } from "react-redux";

export const WorkflowHooks = () => {
  const repository = new EcertificateRepositoryImpl();
  const workflowUseCase = new ECertificateUseCase(repository);

  const [data, setData] = useState<EcertificateWorkflowDetail[]>([]);
  const [search, setSearch] = useState("");
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [detailData, setDetailData] = useState<EcertificateWorkflowDetail>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const state = useSelector(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (state: any) => state.authReducer && state.authReducer
  );

  useEffect(() => {
    fetchData();
  }, [page, search, change]);

  const fetchData = async () => {
    try {
      const response = await workflowUseCase.GetWorkflowEcertificate({
        email: state.auth.email,
      });
      setData(response.data);
    } catch (error) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    search,
    setSearch,
    page,
    setPage,
    detailData,
    setDetailData,
    setChange,
    error,
  };
};
