import { useEffect, useState } from "react";
import { FieldValuesUseCase } from "../../domain/usecases/worksheet/FieldValues";
import { OnSubmitEntities } from "../../domain/entities/worksheet/OnSubmitEntities";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ReportGenerateEntities } from "../../domain/entities/worksheet/ReportEntities";
import { ReportRepositoryImpl } from "../../data/repositories/worksheet/ReportRepositoryImpl";
import { ReportUseCase } from "../../domain/usecases/order/ReportUseCase";
import { FieldValuesRepositoryImpl } from "../../data/repositories/worksheet/FieldValuesRepositoryImpl";
import {
  ExcelValuesCreateEntities,
  ExcelValuesUpdateEntities,
  FieldValuesCreateEntities,
  FieldValuesUpdateEntities,
} from "../../domain/entities/worksheet/FieldValuesEntities";
import { useNavigate } from "react-router-dom";

export const InspectionHooks = (no_order: string, menuIdParam: number) => {
  const navigate = useNavigate();

  const fieldValuesRepository = new FieldValuesRepositoryImpl();
  const fieldValuesUseCase = new FieldValuesUseCase(fieldValuesRepository);
  const [dataInspection, setData] = useState<OnSubmitEntities[]>([]);
  const [change, setChange] = useState(false);
  const [loadingInspection, setLoadingInspection] = useState(true);
  const [searchInspection, setSeachInspection] = useState<string | undefined>(
    ""
  );
  const [errorInspection, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailDataInspection, setDetailDataInspection] =
    useState<OnSubmitEntities>();

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [noOrder, setNoOrder] = useState(no_order);
  const [menuId, setMenuId] = useState(menuIdParam);

  const reportRepository = new ReportRepositoryImpl();
  const reportUseCase = new ReportUseCase(reportRepository);
  const deleteModal = () => setDeleteModalOpen(!deleteModalOpen);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fieldValuesUseCase.getDataUseCase({
          page,
          limit: 10,
          search,
          noOrder,
          menuId,
        });
        setData(response.data);
        setPaging(response.paging);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoadingInspection(false);
      }
    };

    fetchData();
  }, [change, searchInspection, noOrder, menuId, page, search]);

  const addInspection = async (data: FieldValuesCreateEntities[]) => {
    setLoadingInspection(true);
    await fieldValuesUseCase
      .postData(data, noOrder, menuId)
      .then((res) => {
        SuccessHandlingUtils(res);
        navigate(-1);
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
        setError("Failed to add item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingInspection(false);
      });
  };

  const editInspection = async (
    id: number,
    data: (FieldValuesCreateEntities | FieldValuesUpdateEntities)[]
  ) => {
    setLoadingInspection(true);
    await fieldValuesUseCase
      .editData(id, data)
      .then((res) => {
        SuccessHandlingUtils(res);
        navigate(-1);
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
        setError("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingInspection(false);
      });
  };

  const addExcelInspection = async (data: ExcelValuesCreateEntities) => {
    setLoadingInspection(true);
    await fieldValuesUseCase
      .excelPostData(data, noOrder, menuId)
      .then((res) => {
        SuccessHandlingUtils(res);
        navigate(-1);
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
        setError("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingInspection(false);
      });
  };

  const editExcelInspection = async (
    id: number,
    data: ExcelValuesUpdateEntities
  ) => {
    setLoadingInspection(true);
    await fieldValuesUseCase
      .excelEditData(id, data)
      .then((res) => {
        SuccessHandlingUtils(res);
        navigate(-1);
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
        setError("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingInspection(false);
      });
  };

  const editFieldValuesInspection = async (
    id: number,
    data: (FieldValuesCreateEntities | FieldValuesUpdateEntities)[]
  ) => {
    setLoadingInspection(true);
    await fieldValuesUseCase
      .editData(id, data)
      .then((res) => {
        SuccessHandlingUtils(res);
        navigate(-1);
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
        setError("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingInspection(false);
      });
  };

  const deleteInspection = async (id: number) => {
    setLoadingInspection(true);
    await fieldValuesUseCase
      .delete(id)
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
        setError("Failed to update item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingInspection(false);
      });
  };

  const generateReport = async (id: number, data: ReportGenerateEntities) => {
    setLoadingInspection(true);
    await reportUseCase
      .GenerateReport(id, data)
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
        setError("Failed to create item");
      })
      .finally(() => {
        setChange(!change);
        setLoadingInspection(false);
      });
  };

  return {
    dataInspection,
    deleteModal,
    deleteModalOpen,
    setDeleteModalOpen,
    errorInspection,
    addInspection,
    editInspection,
    deleteInspection,
    paging,
    loadingInspection,
    setSeachInspection,
    setPage,
    generateReport,
    setSearch,
    detailDataInspection,
    setDetailDataInspection,
    setNoOrder,
    setMenuId,
    change,
    setChange,
    addExcelInspection,
    editExcelInspection,
    editFieldValuesInspection,
  };
};
