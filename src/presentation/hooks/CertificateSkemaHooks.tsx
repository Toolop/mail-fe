import { useState, useEffect } from "react";

import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { CertificateSkemaRepositoryImpl } from "../../data/repositories/order/CertificateSkemaRepositoryImpl";
import {
  CertificateSkemaCreateEntities,
  CertificateSkemaEntities,
  CertificateSkemaUpdateEntities,
} from "../../domain/entities/order/CertificateSkemaEntities";
import { CertificateSkemaUseCase } from "../../domain/usecases/order/CertificateSkemaUseCase";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { useNavigate } from "react-router-dom";

export const CertificateSkemaHooks = (limit = 10, menuId?: number) => {
  const certificateSkemaRepository = new CertificateSkemaRepositoryImpl();
  const certificateSkemaUseCase = new CertificateSkemaUseCase(
    certificateSkemaRepository
  );
  const [dataCertificateSkema, setData] = useState<CertificateSkemaEntities[]>(
    []
  );
  const [search, setSearchCertificateSkema] = useState("");
  const [change, setChange] = useState(false);
  const [page, setPageDataCertificateSkema] = useState(1);
  const [pagingCertificateSkema, setPaging] = useState<PagingEntities>();
  const [detailDataDataCertificateSkema, setDetailDataCertificateSkema] =
    useState<CertificateSkemaEntities>();
  const [loadingDataCertificateSkema, setLoading] = useState(true);
  const [errorDataCertificateSkema, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editModalOpenDataCertificateSkema, setEditModal] =
    useState<boolean>(false);
  const [deleteModalOpenDataCertificateSkema, setDeleteModal] =
    useState<boolean>(false);
  const [limitState] = useState(limit);
  const createModal = () => setIsModalOpen(!isModalOpen);
  const editModal = () => setEditModal(!editModalOpenDataCertificateSkema);
  const deleteModal = () =>
    setDeleteModal(!deleteModalOpenDataCertificateSkema);
  const changeDataCertificateSkema = () => setChange(!change);
  const navigate = useNavigate();

  useEffect(() => {
    if (menuId) {
      fetchData(menuId);
    }
  }, [change, search, page, menuId]);

  const fetchData = async (menuId: number) => {
    try {
      const response = await certificateSkemaUseCase.getDataCertificateSkema({
        page: page,
        limit: limitState,
        search: search,
        menuId: menuId,
      });
      setData(response.data);
      setPaging(response.paging);
    } catch (errorDataCertificateSkema) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };
  // Get Detail Data
  const getDetailDataCertificateSkema = async (id: number) => {
    setLoading(true);
    try {
      const response = await certificateSkemaUseCase.GetDetailCertificateSkema(
        id
      );
      setDetailDataCertificateSkema(response.data);
    } catch (errorDataCertificateSkema) {
      setError("Failed to fetch certificateSkema details");
    } finally {
      setLoading(false);
    }
  };

  // Create new data item
  const addDataCertificateSkema = async (
    data: CertificateSkemaCreateEntities
  ) => {
    setLoading(true);
    await certificateSkemaUseCase
      .CreateCertificateSkema(data)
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
        createModal();
        setLoading(false);
        navigate(-1);
      });
  };

  const editDataCertificateSkema = async (
    updatedItem: CertificateSkemaUpdateEntities
  ) => {
    setLoading(true);
    await certificateSkemaUseCase
      .UpdateCertificateSkema(detailDataDataCertificateSkema?.id, updatedItem)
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
        setEditModal(false);
        setLoading(false);
      });
  };

  const deleteData = async (id: number) => {
    await certificateSkemaUseCase
      .DeleteCertificateSkema(id)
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
        setData((prevItems) => prevItems.filter((i) => i.id !== id));
        deleteModal();
      });
  };

  return {
    dataCertificateSkema,
    loadingDataCertificateSkema,
    errorDataCertificateSkema,
    addDataCertificateSkema,
    setSearchCertificateSkema,
    isModalOpen,
    createModal,
    deleteData,
    editModal,
    deleteModal,
    setDeleteModal,
    fetchData,
    deleteModalOpenDataCertificateSkema,
    editModalOpenDataCertificateSkema,
    detailDataDataCertificateSkema,
    setPageDataCertificateSkema,
    editDataCertificateSkema,
    setDetailDataCertificateSkema,
    getDetailDataCertificateSkema,
    pagingCertificateSkema,
    changeDataCertificateSkema,
  };
};
