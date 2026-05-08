import { useState, useEffect } from "react";
import { LogMenuUseCase } from "../../domain/usecases/menu/LogMenuUseCase";
import { LogMenuRepositoryImpl } from "../../data/repositories/menu/LogMenuRepositoryImpl";
import { LogMenuEntities } from "../../domain/entities/log/log_menu_entities";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";

export const LogMenuHooks = (menuId: number, limit: number = 10) => {
  const logMenuRepository = new LogMenuRepositoryImpl();
  const logMenuUseCase = new LogMenuUseCase(logMenuRepository);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [dataLogMenu, setData] = useState<LogMenuEntities[]>([]);
  const [loadingLogMenu, setLoadingLogMenu] = useState(true);
  const [, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await logMenuUseCase.getDataMenu({
          search: "",
          menuId: menuId,
          limit,
          page,
        });
        setData(response.data);
        setPaging(response.paging);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoadingLogMenu(false);
      }
    };

    fetchData();
  }, [page]);

  return {
    dataLogMenu,
    paging,
    setPage,
    setPaging,
    loadingLogMenu,
  };
};
