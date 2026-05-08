import { useState, useEffect } from "react";
import { TypeMenuUseCase } from "../../domain/usecases/menu/MenuTypeUseCase";
import { TypeMenuEntities } from "../../domain/entities/menu/MenuTypeEntities";
import { TypeMenuRepositoryImpl } from "../../data/repositories/menu/MenuTypeRepositoryImpl";

export const TypemenuHooks = () => {
  const typeMenuRepository = new TypeMenuRepositoryImpl();
  const typeMenuUseCase = new TypeMenuUseCase(typeMenuRepository);
  const [dataTypeMenu, setData] = useState<TypeMenuEntities[]>([]);
  const [loadingTypeMenu, setLoadingTypeMenu] = useState(true);
  const [, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await typeMenuUseCase.getDataMenuType();
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoadingTypeMenu(false);
      }
    };
    fetchData();
  }, []);

  return {
    dataTypeMenu,
    loadingTypeMenu,
  };
};
