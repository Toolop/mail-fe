import { useState, useEffect } from "react";
import { JasaUseCase } from "../../../domain/usecases/master/JasaUseCase";
import { JasaRepositoryImpl } from "../../../data/repositories/master/JasaRepositoryImpl";
import Swal from "sweetalert2";
import { PagingEntities } from "../../../domain/entities/global/PagingEntities";
import { JasaEntities } from "../../../domain/entities/master/JasaEntities";

export const JasaHooks = (limit?: number) => {
  const jasaRepository = new JasaRepositoryImpl();
  const jasaUseCase = new JasaUseCase(jasaRepository);
  const [dataJasa, setData] = useState<JasaEntities[]>([]);
  const [, setDetailData] = useState();
  const [loadingJasa, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await jasaUseCase.getDataUseCase({
          limit,
          page,
          search: search,
        });
        setData(response.data);
        setPaging(response.paging);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [change, limit, page, search]);

  const syncData = async () => {
    try {
      setLoading(true);
      await jasaUseCase.syncDataUseCase();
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
    paging,
    setPage,
    page,
    dataJasa,
    setDetailData,
    loadingJasa,
    setSearch,
    syncData,
  };
};
