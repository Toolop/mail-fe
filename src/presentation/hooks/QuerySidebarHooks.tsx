import { useState, useEffect } from "react";
import { QuerySidebarRepositoryImpl } from "../../data/repositories/master/QuerySidebarRepositoryImpl";
import { QuerySidebarUseCase } from "../../domain/usecases/master/QuerySidebarUseCase";
import { QuerySidebarEntities } from "../../domain/entities/master/QuerySidebarEntities";

export const QuerySidebarHooks = () => {
  const repository = new QuerySidebarRepositoryImpl();
  const useCase = new QuerySidebarUseCase(repository)

  const [data, setData] = useState<QuerySidebarEntities[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await useCase.getDataUseCase();
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    data,
    loading,
    error
  }
}