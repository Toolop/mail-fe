import { useState, useEffect } from "react";
import { PortofolioRepositoryImpl } from "../../../data/repositories/master/PortofolioRepositoryImpl";
import { PortofolioUseCase } from "../../../domain/usecases/master/PortofolioUseCase";
import { PortofolioEntities } from "../../../domain/entities/master/PortofolioEntities";
import Swal from "sweetalert2";

export const PortofolioHooks = () => {
  const portofolioRepository = new PortofolioRepositoryImpl();
  const portofolioUseCase = new PortofolioUseCase(portofolioRepository);
  const [dataPortofolio, setData] = useState<PortofolioEntities[]>([]);
  const [setDetailData] = useState();
  const [loadingPorto, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);
  const [change, setChange] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await portofolioUseCase.getDataUseCase();
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const syncData = async () => {
    try {
      setLoading(true);
      await portofolioUseCase.syncDataUseCase();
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
    dataPortofolio,
    setDetailData,
    loadingPorto,
    syncData,
  };
};
