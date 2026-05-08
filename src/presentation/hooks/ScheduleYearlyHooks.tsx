import { useState, useEffect } from "react";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ScheduleYearlyRepositoryImpl } from "../../data/repositories/supervision/ScheduleYearlyRepositoryImpl";
import { ScheduleYearlyUseCase } from "../../domain/usecases/supervision/ScheduleYearlyUseCase";
import {
  ScheduleYearlyCreateEntities,
  ScheduleYearlyCreateUpdateEntities,
  ScheduleYearlyEntities,
  ScheduleYearlyUpdateEntities,
} from "../../domain/entities/supervision/ScheduleYearlyEntities";
import {
  SupervisionYearRecordEnd,
  SupervisionYearRecordStart,
} from "../../domain/entities/supervision/SupervisionEntities";
import {
  ScheduleYearlyHeaderEntities,
  ScheduleYearlyHeaderUpdateEntities,
} from "../../domain/entities/supervision/ScheduleYearlyHeaderEntities";
import { ScheduleYearlyHeaderRepositoryImpl } from "../../data/repositories/supervision/ScheduleYearlyHeaderRepositoryImpl";
import { ScheduleYearlyHeaderUseCase } from "../../domain/usecases/supervision/ScheduleYearlyHeaderUseCase";
import { UnitKerjaEntities } from "../../domain/entities/master/UnitKerjaEntities";
import { useNavigate } from "react-router-dom";

export const ScheduleYearlyHooks = (
  headerId: number | undefined = undefined,
  limit = 10,
  startYear = SupervisionYearRecordStart
) => {
  const repository = new ScheduleYearlyRepositoryImpl();
  const useCase = new ScheduleYearlyUseCase(repository);
  const headerRepository = new ScheduleYearlyHeaderRepositoryImpl();
  const headerUseCase = new ScheduleYearlyHeaderUseCase(headerRepository);
  const [data, setData] = useState<ScheduleYearlyEntities[]>([]);
  const [searchHeaderId, setSearchHeaderId] = useState(headerId);
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<ScheduleYearlyEntities>();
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

  const navigate = useNavigate();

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
        const response = await useCase.getDataScheduleYearly({
          page: page,
          limit: limit,
          search: "",
          headerId: searchHeaderId,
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
  }, [change, searchHeaderId, page]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await headerUseCase.getDataScheduleYearly({
          page: page,
          limit: limit,
          search: "",
        });
        let data = response.data as ScheduleYearlyHeaderEntities[];
        const uniqueUnits = Array.from(
          new Map(
            data.map((item) => [
              item.unitId,
              { id: item.unitId, name: item.unitName },
            ])
          ).values()
        ) as UnitKerjaEntities[];
        setUnitsList(uniqueUnits);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoadingUnitsList(false);
      }
    };

    setLoadingUnitsList(true);
    fetchData();
  }, [change]);

  // Update, delete insert data item where necessary
  const upsertData = async (
    unitId: number,
    unitName: string,
    year: number,
    data: ScheduleYearlyCreateUpdateEntities[]
  ) => {
    setLoading(true);
    await useCase
      .UpsertScheduleYearly(unitId, unitName, year, data)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        ErrorHandlingUtils(err.response.data);
        setError("Failed to process item");
      })
      .finally(() => {
        setChange(!change);
        createModal();
        setLoading(false);
        navigate(-1);
      });
  };

  const updateHeaderData = async (
    id: number,
    data: ScheduleYearlyHeaderUpdateEntities
  ) => {
    setLoading(true);
    await headerUseCase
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

  // Create new data item
  const addData = async (data: ScheduleYearlyCreateEntities) => {
    setLoading(true);
    await useCase
      .CreateScheduleYearly(data)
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
      const res = await useCase.getDetailScheduleYearly(id);
      return res.data;
    } catch (err: any) {
      ErrorHandlingUtils(err.response?.data);
      setError("Failed to fetch detail item data");
    }
  };
  const editData = async (updatedItem: ScheduleYearlyUpdateEntities) => {
    setLoading(true);
    await useCase
      .UpdateScheduleYearly(detailData?.id, updatedItem)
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
      .DeleteScheduleYearly(id)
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
    upsertData,
    setSearchHeaderId,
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
    updateHeaderData,
    change,
    yearsList,
    unitsList,
    loadingUnitsList,
  };
};
