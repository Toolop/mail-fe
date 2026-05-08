import { useState, useEffect } from "react";
import {
  RoleCreateUpdateEntities,
  RoleEntities,
} from "../../domain/entities/user/RoleEntities";
import { RoleUseCase } from "../../domain/usecases/user/RoleUseCase";
import { RoleRepositoryImpl } from "../../data/repositories/user/RoleRepository";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";

export const RoleHooks = () => {
  const roleRepository = new RoleRepositoryImpl();
  const roleUseCase = new RoleUseCase(roleRepository);
  const [data, setData] = useState<RoleEntities[]>([]);
  const [search, setSearch] = useState("");
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<RoleEntities>();
  const [loading, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState<boolean>(false);
  const [editModalOpen, setEditModal] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModal] = useState<boolean>(false);

  const createModal = () => setCreateModalOpen(!createModalOpen);
  const editModal = () => setEditModal(!editModalOpen);
  const deleteModal = () => setDeleteModal(!deleteModalOpen);

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await roleUseCase.getDataUseCase({
          page: page,
          limit: 10,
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
  }, [page, search, change]);

  // Create new data item
  const addData = async (data: RoleCreateUpdateEntities) => {
    setLoading(true);
    await roleUseCase
      .create(data)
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
        setChange((prev) => !prev);
        createModal();
        setLoading(false);
      });
  };

  const editData = async (updatedItem: RoleCreateUpdateEntities) => {
    if (!detailData) return;
    setLoading(true);
    await roleUseCase
      .update(detailData.id, updatedItem)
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
        setChange((prev) => !prev);
        setEditModal(false);
        setLoading(false);
      });
  };

  const deleteData = async (id: number) => {
    setLoading(true);
    await roleUseCase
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
        setError("Failed to delete item");
      })
      .finally(() => {
        setChange((prev) => !prev);
        deleteModal();
        setLoading(false);
      });
  };

  return {
    data,
    loading,
    search,
    setSearch,
    page,
    setPage,
    paging,
    detailData,
    setDetailData,
    createModal,
    createModalOpen,
    editModal,
    editModalOpen,
    deleteModal,
    deleteModalOpen,
    addData,
    editData,
    deleteData,
  };
};
