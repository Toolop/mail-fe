import { useState, useEffect } from "react";
import { TypeFieldRepositoryImpl } from "../../data/repositories/worksheet/TypeFieldRepository";
import { TypeFieldUseCase } from "../../domain/usecases/worksheet/TypeFieldUseCase";
import { TypeFieldEntities } from "../../domain/entities/master/TypeFieldEntities";

export const TypeFieldHooks = () => {
  const typeFieldRepository = new TypeFieldRepositoryImpl();
  const typeFieldUseCase = new TypeFieldUseCase(typeFieldRepository);
  const [dataTypeField, setData] = useState<TypeFieldEntities[]>([]);
  const [loadingTypeField, setLoadingTypeField] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await typeFieldUseCase.getDataTypeField();
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoadingTypeField(false);
      }
    };
    fetchData();
  }, []);

  return {
    dataTypeField,
    loadingTypeField,
    error,
  };
};
