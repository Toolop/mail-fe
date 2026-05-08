import { useState, useEffect } from "react";
import { FieldUseCase } from "../../domain/usecases/worksheet/WorksheetFieldUseCase";
import {
  FieldCreateEntities,
  FieldEntities,
  FieldUpdateEntities,
} from "../../domain/entities/worksheet/WorksheetFieldEntities";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { FieldRepositoryImpl } from "../../data/repositories/worksheet/WorksheetRepositoryImpl";

export const WorksheetFieldHooks = (
  menuId: number,
  hidden: string = "Excel",
  notHidden: string = "",
  limit: number = 0
) => {
  const fieldRepository = new FieldRepositoryImpl();
  const fieldUseCase = new FieldUseCase(fieldRepository);
  const [dataField, setData] = useState<FieldEntities[]>([]);
  const [search, setSearch] = useState(notHidden);
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<FieldEntities>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFieldModalOpen, setIsFieldModalOpen] = useState<boolean>(false);

  const changeData = () => setChange(!change);

  const SetIsFieldModalOpen = (datas?: FieldEntities[]) => {
    if (datas) {
      setData(datas);
    }
    setIsFieldModalOpen(!isFieldModalOpen);
  };

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fieldUseCase.getDataField({
          page: page,
          limit: limit,
          search,
          menuId,
          hidden,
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
  }, [change, search, page, menuId, hidden, notHidden, limit]);

  // Create new data item
  const addData = async (data: FieldCreateEntities[]) => {
    setLoading(true);
    await fieldUseCase
      .CreateField(data, menuId)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        if (err.code === "ECONNABORTED") {
          ErrorHandlingUtils({
            status: "Pengmabilan gagal",
            message: "Request timed out. Please try again later.",
          });
        } else {
          ErrorHandlingUtils(err.response.data);
        }
        setError("Failed to delete item");
      })
      .finally(() => {
        setChange(!change);
        setLoading(false);
      });
  };

  const editData = async (updatedItem: FieldUpdateEntities) => {
    setLoading(true);
    await fieldUseCase
      .UpdateField(detailData?.id, updatedItem)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        if (err.code === "ECONNABORTED") {
          ErrorHandlingUtils({
            status: "Pengmabilan gagal",
            message: "Request timed out. Please try again later.",
          });
        } else {
          ErrorHandlingUtils(err.response.data);
        }
        setError("Failed to delete item");
      })
      .finally(() => {
        setChange(!change);
        setLoading(false);
      });
  };

  const deleteData = async (id: number) => {
    setLoading(true);
    await fieldUseCase
      .DeleteField(id)
      .then((res) => {
        SuccessHandlingUtils(res);
      })
      .catch((err) => {
        if (err.code === "ECONNABORTED") {
          ErrorHandlingUtils({
            status: "Pengmabilan gagal",
            message: "Request timed out. Please try again later.",
          });
        } else {
          ErrorHandlingUtils(err.response.data);
        }
        setError("Failed to delete item");
      })
      .finally(() => {
        setChange(!change);
        setLoading(false);
      });
  };

  return {
    dataField,
    loading,
    error,
    addData,
    setSearch,
    deleteData,
    isFieldModalOpen,
    SetIsFieldModalOpen,
    detailData,
    setPage,
    editData,
    setDetailData,
    paging,
    changeData,
  };
};
