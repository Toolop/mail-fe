import { useState, useEffect } from "react";

import {
  WorksheetFieldDropdownCreateEntities,
  WorksheetFieldDropdownEntities,
  WorksheetFieldDropdownUpdateEntities,
} from "../../domain/entities/worksheet/WorksheetDropdown";
import { WorksheetFieldDropdownUseCase } from "../../domain/usecases/worksheet/WorksheetDropdownUseCase";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { WorksheetDropdownFieldRepositoryImpl } from "../../data/repositories/worksheet/WorksheetDropdownRepositoryImpl";

export const WorksheetFieldDropdownHooks = () => {
  const worksheetFieldDrodpdownRepository =
    new WorksheetDropdownFieldRepositoryImpl();

  const worksheetFieldDrodpdownUseCase = new WorksheetFieldDropdownUseCase(
    worksheetFieldDrodpdownRepository
  );

  const [dataWorksheetFieldDropdown, setData] = useState<
    WorksheetFieldDropdownEntities[]
  >([]);
  const [search, setSearch] = useState("");
  const [change, setChange] = useState(false);
  const [idFieldDropdown, setIdFieldDropdown] = useState();
  const [fieldId, setFieldId] = useState();
  const [loadingFieldDropdown, setLoadingFieldDropdown] = useState(true);
  const [errorFieldDropdown, setErrorFieldDropdown] = useState<string | null>(
    null
  );
  const [isModalFieldDropdownOpen, setIsModalFieldDropdownOpen] =
    useState<boolean>(false);
  const [isDeleteModalFieldDropdownOpen, setIsDeleteModalFieldDropdownOpen] =
    useState<boolean>(false);

  const [editFieldDropdown, setEditFieldDropdown] = useState();

  const createModal = () =>
    setIsModalFieldDropdownOpen(!isModalFieldDropdownOpen);
  const deleteModalFieldDropdown = () =>
    setIsDeleteModalFieldDropdownOpen(!isDeleteModalFieldDropdownOpen);

  useEffect(() => {
    if (fieldId) {
      fetchData();
    }
  }, [change, search, fieldId]);

  const fetchData = async () => {
    try {
      const response =
        await worksheetFieldDrodpdownUseCase.getDataWorksheetDropdown({
          fieldId: fieldId,
          search: search,
        });
      setData(response.data);
    } catch (error) {
      setErrorFieldDropdown("Failed to fetch data");
    } finally {
      setLoadingFieldDropdown(false);
    }
  };
  // Create new data item
  const addData = async (data: WorksheetFieldDropdownCreateEntities) => {
    setLoadingFieldDropdown(true);
    await worksheetFieldDrodpdownUseCase
      .CreateWorksheetDropdown(data)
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
        setErrorFieldDropdown("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingFieldDropdown(false);
      });
  };

  const editData = async (
    id: number,
    updatedItem: WorksheetFieldDropdownUpdateEntities
  ) => {
    setLoadingFieldDropdown(true);
    await worksheetFieldDrodpdownUseCase
      .UpdateWorksheetDropdown(id, updatedItem)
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
        setErrorFieldDropdown("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingFieldDropdown(false);
      });
  };

  const deleteDataFieldDropdown = async (id: number) => {
    await worksheetFieldDrodpdownUseCase
      .DeleteWorksheetDropdown(id)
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
        setErrorFieldDropdown("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingFieldDropdown(false);
      });
  };

  return {
    dataWorksheetFieldDropdown,
    loadingFieldDropdown,
    errorFieldDropdown,
    addData,
    setSearch,
    isModalFieldDropdownOpen,
    createModal,
    deleteDataFieldDropdown,
    deleteModalFieldDropdown,
    isDeleteModalFieldDropdownOpen,
    editData,
    fieldId,
    setIdFieldDropdown,
    idFieldDropdown,
    editFieldDropdown,
    setEditFieldDropdown,
    setFieldId,
  };
};
