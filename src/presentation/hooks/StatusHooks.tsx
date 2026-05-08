import { useState, useEffect } from "react";
import { StatusEntities } from "../../domain/entities/master/StatusEntities";
import { StatusRepositoryImpl } from "../../data/repositories/master/StatusRepositoryImpl";
import { StatusUseCase } from "../../domain/usecases/master/StatusUseCase";

export const StatusHooks = (module?: string) => {
  const repository = new StatusRepositoryImpl()
  const useCase = new StatusUseCase(repository)
  const [data, setData] = useState<StatusEntities[]>([]);
  const [change, setChange] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await useCase.getStatusUseCase(module);
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [change]);

  const getStatusById = async (id: number): Promise<StatusEntities> => {
    setLoading(true);
    try {
      const response = await useCase.getStatusById(id);
      return response.data;
    } catch (error) {
      setError("Failed to fetch data");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    changeData: () => setChange(!change),
    getStatusById,
  }
}