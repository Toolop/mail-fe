import { useState, useEffect } from "react";
import { ScheduleYearlyHeaderRepositoryImpl } from "../../data/repositories/supervision/ScheduleYearlyHeaderRepositoryImpl";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import {
  ScheduleYearlyHeaderEntities,
  ScheduleYearlyHeaderUpdateEntities,
} from "../../domain/entities/supervision/ScheduleYearlyHeaderEntities";
import { ScheduleYearlyHeaderUseCase } from "../../domain/usecases/supervision/ScheduleYearlyHeaderUseCase";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import {
  SupervisionYearRecordEnd,
  SupervisionYearRecordStart,
} from "../../domain/entities/supervision/SupervisionEntities";
import { UnitKerjaEntities } from "../../domain/entities/master/UnitKerjaEntities";

export const ScheduleYearlyHeaderDetailHooks = (
  id: number | undefined = undefined,
  unitId: number | undefined = undefined,
  startYear = SupervisionYearRecordStart
) => {
  const repository = new ScheduleYearlyHeaderRepositoryImpl();
  const useCase = new ScheduleYearlyHeaderUseCase(repository);

  const [data, setData] = useState<ScheduleYearlyHeaderEntities>();
  const [searchId, setSearchId] = useState(id);
  const [searchYear, setSearchYear] = useState(new Date().getFullYear());
  const [searchUnitId, setSearchUnitId] = useState(unitId);
  const [change, setChange] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unitsList, setUnitsList] = useState<UnitKerjaEntities[]>([]);
  const [loadingUnitsList, setLoadingUnitsList] = useState(true);

  const yearsList = Array.from(
    { length: SupervisionYearRecordEnd - startYear },
    (_, i) => ({
      year: SupervisionYearRecordEnd - i,
    })
  );

  useEffect(() => {
    const fetchData = async (searchId: number) => {
      const res = await getDetailDataById(searchId);
      setData(res);
    };
    if (searchId) fetchData(searchId);
  }, [change, searchId]);

  useEffect(() => {
    const fetchData = async (searchYear: number, searchUnitId: number) => {
      const res = await getDetailDataByYearUnit(searchYear, searchUnitId);
      setData(res);
    };
    if (searchYear && searchUnitId) {
      fetchData(searchYear, searchUnitId);
    }
  }, [change, searchYear, searchUnitId]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await useCase.getUnitsList();
        setUnitsList(response.data as UnitKerjaEntities[]);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoadingUnitsList(false);
      }
    };

    setLoadingUnitsList(true);
    fetchData();
  }, [change]);

  const getDetailDataById = async (id: number) => {
    setLoading(true);
    try {
      const res = await useCase.getDetailScheduleYearlyHeaderById(id);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      ErrorHandlingUtils(err.response?.data);
      setError("Failed to fetch detail item data");
    } finally {
      setLoading(false);
    }
  };

  const getDetailDataByYearUnit = async (year: number, unitId: number) => {
    setLoading(true);
    try {
      const res = await useCase.getDetailScheduleYearlyHeaderByYearUnit(
        year,
        unitId
      );
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      ErrorHandlingUtils(err.response?.data);
      setError("Failed to fetch detail item data");
    } finally {
      setLoading(false);
    }
  };

  const updateData = async (
    id: number,
    data: ScheduleYearlyHeaderUpdateEntities
  ) => {
    setLoading(true);
    await useCase
      .updateDataScheduleYearly(id, data)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        ErrorHandlingUtils(err.response.data);
        setError("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoading(false);
      });
  };

  return {
    data,
    change,
    loading,
    error,
    updateData,
    setSearchId,
    setSearchYear,
    setSearchUnitId,
    setChange,
    unitsList,
    loadingUnitsList,
    yearsList,
  };
};
