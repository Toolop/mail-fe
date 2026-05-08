import { useState, useEffect } from "react";
import { ScheduleMonthlyRepositoryImpl } from "../../data/repositories/supervision/ScheduleMonthlyRepositoryImpl";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import {
  ScheduleMonthlyEntities,
  ScheduleMonthlyCreateEntities,
  ScheduleMonthlyUpdateEntities,
} from "../../domain/entities/supervision/ScheduleMonthlyEntities";
import { ScheduleMonthlyUseCase } from "../../domain/usecases/supervision/ScheduleMonthlyUseCase";
import {
  SupervisionYearRecordEnd,
  SupervisionYearRecordStart,
} from "../../domain/entities/supervision/SupervisionEntities";
import { UnitKerjaEntities } from "../../domain/entities/master/UnitKerjaEntities";
import { useSelector } from "react-redux";

export const ScheduleMonthlyHooks = (
  limit = 10,
  startYear = SupervisionYearRecordStart,
  unitId = useSelector((state: any) => state.authReducer.auth.unitId)
) => {
  const repository = new ScheduleMonthlyRepositoryImpl();
  const useCase = new ScheduleMonthlyUseCase(repository);
  const [data, setData] = useState<ScheduleMonthlyEntities[]>([]);
  const [searchDate, setSearchDate] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
  });
  const [searchUnitId, setSearchUnitId] = useState(unitId);
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<ScheduleMonthlyEntities>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editModalOpen, setEditModal] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModal] = useState<boolean>(false);
  const [detailModalOpen, setDetailModal] = useState<boolean>(false);
  const [unitsList, setUnitsList] = useState<UnitKerjaEntities[]>([]);
  const [loadingUnitsList, setLoadingUnitsList] = useState(true);

  const createModal = () => setIsModalOpen(!isModalOpen);
  const editModal = () => setEditModal(!editModalOpen);
  const deleteModal = () => setDeleteModal(!deleteModalOpen);
  const detailModal = () => setDetailModal(!detailModalOpen);
  const changeData = () => setChange(!change);

  const setSearchDateValues = (newMonth?: number, newYear?: number) => {
    setSearchDate((prev) => ({
      month: newMonth !== undefined ? newMonth : prev.month,
      year: newYear !== undefined ? newYear : prev.year,
    }));
  };

  const yearsList = Array.from(
    { length: SupervisionYearRecordEnd - startYear },
    (_, i) => ({
      year: SupervisionYearRecordEnd - i,
    })
  );

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await useCase.getDataScheduleMonthly({
          page: page,
          limit: limit,
          search: "",
          unitId: searchUnitId,
          month: searchDate.month,
          year: searchDate.year,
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
  }, [change, searchUnitId, searchDate, page]);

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

  // Create new data item
  const addData = async (data: ScheduleMonthlyCreateEntities) => {
    setLoading(true);
    await useCase
      .CreateScheduleMonthly(data)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        ErrorHandlingUtils(err.response.data);
        setError("Failed to add item");
      })
      .finally(() => {
        setChange(!change);
        createModal();
        setLoading(false);
      });
  };

  const getDetailData = async (id: number) => {
    try {
      const res = await useCase.getDetailScheduleMonthly(id);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      ErrorHandlingUtils(err.response?.data);
      setError("Failed to fetch detail item data");
    }
  };
  const editData = async (updatedItem: ScheduleMonthlyUpdateEntities) => {
    setLoading(true);
    await useCase
      .UpdateScheduleMonthly(detailData?.id, updatedItem)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        ErrorHandlingUtils(err.response.data);
        setError("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setEditModal(false);
        setLoading(false);
      });
  };

  const deleteData = async (id: number) => {
    await useCase
      .DeleteScheduleMonthly(id)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        ErrorHandlingUtils(err.response.data);
        setError("Failed to delete item");
      })
      .finally(() => {
        setChange(!change);
        deleteModal();
        setLoading(false);
      });
  };

  return {
    data,
    loading,
    error,
    addData,
    setSearchDateValues,
    setSearchUnitId,
    isModalOpen,
    createModal,
    deleteData,
    editModal,
    deleteModal,
    deleteModalOpen,
    editModalOpen,
    detailData,
    setPage,
    editData,
    setDetailData,
    detailModal,
    detailModalOpen,
    paging,
    changeData,
    getDetailData,
    change,
    yearsList,
    unitsList,
    loadingUnitsList,
  };
};
