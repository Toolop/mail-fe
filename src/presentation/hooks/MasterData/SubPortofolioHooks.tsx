import { useState, useEffect } from "react";
import { SubPortofolioRepositoryImpl } from "../../../data/repositories/master/SubPortofolioRepositoryImpl";
import { SubPortofolioUseCase } from "../../../domain/usecases/master/SubPortofolioUseCase";
import { SubPortofolioEntities } from "../../../domain/entities/master/SubPortofolioEntities";
import Swal from "sweetalert2";

export const SubPortofolioHooks = () => {
  const subPortofolioRepository = new SubPortofolioRepositoryImpl();
  const subPortofolioUseCase = new SubPortofolioUseCase(
    subPortofolioRepository
  );
  const [dataSubPortofolio, setData] = useState<SubPortofolioEntities[]>([]);
  const [, setDetailData] = useState();
  const [loadingSubPorto, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);
  const [change, setChange] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await subPortofolioUseCase.getDataUseCase();
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [change]);

  const syncData = async () => {
    try {
      setLoading(true);
      await subPortofolioUseCase.syncDataUseCase();
      Swal.fire({
        title: "Data Sinkronisasi!",
        text: "berhasil",
        icon: "success",
      });
      setChange(!change);
      setLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      let message = err.message;
      if (err.response) {
        message = err.response.data.message;
      }
      Swal.fire({
        title: "Sinkronisasi gagal!",
        text: message,
        icon: "error",
      });
      setLoading(false);
    }
  };

  return {
    dataSubPortofolio,
    setDetailData,
    loadingSubPorto,
    syncData,
  };
};
