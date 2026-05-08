import { useState, useEffect } from "react";
import {
  UserCreateEntities,
  UserEntities,
  UserUpdateEntities,
} from "../../domain/entities/user/UserEntities";
import { UserRepositoryImpl } from "../../data/repositories/user/UserRepositoryImplementation";
import { UserUseCase } from "../../domain/usecases/user/UserUseCase";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";

export const UserHooks = (limit = 10) => {
  const userRepository = new UserRepositoryImpl();
  const userUseCase = new UserUseCase(userRepository);
  const [data, setData] = useState<UserEntities[]>([]);
  const [search, setSearch] = useState("");
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<UserEntities>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editModalOpen, setEditModal] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModal] = useState<boolean>(false);
  const createModal = () => setIsModalOpen(!isModalOpen);
  const editModal = () => setEditModal(!editModalOpen);
  const deleteModal = () => setDeleteModal(!deleteModalOpen);
  const changeData = () => setChange(!change);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await userUseCase.GetDataUser({
          page: page,
          limit: limit,
          search: search,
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
  }, [change, search, page, limit]);

  // Get Detail Data
  const getDetailData = async () => {
    setLoading(true);
    try {
      const response = await userUseCase.GetDetailUser();
      setDetailData(response.data);
    } catch (error) {
      setError("Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  // Create new data item
  const addData = async (data: UserCreateEntities) => {
    setLoading(true);
    await userUseCase
      .CreateUser(data)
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
      });
  };

  const editData = async (updatedItem: UserUpdateEntities) => {
    setLoading(true);
    await userUseCase
      .UpdateUser(detailData?.id, updatedItem)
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

  const editDataStatus = async (id: number, status: number) => {
    let temp;
    if (status == 0) {
      temp = 1;
    } else {
      temp = 0;
    }
    status = temp;
    setLoading(true);
    await userUseCase
      .UpdateStatusUser(id, status)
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
    await userUseCase
      .DeleteUser(id)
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
        deleteModal();
      });
  };

  return {
    data,
    loading,
    error,
    addData,
    setSearch,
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
    getDetailData,
    paging,
    editDataStatus,
    changeData,
  };
};
