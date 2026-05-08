/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import {
  MailCreateEntities,
  MailEntities,
  MailUpdateEntities,
} from "../../domain/entities/mail.entities";
import { ApiService } from "../../config/api/api";

export const MailHooks = (user: string) => {
  const [data, setData] = useState<MailEntities[]>([]);
  const [search, setSearch] = useState(user);
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  // const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<MailEntities>();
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
    fetchData();
  }, [page, search, change]);

  const fetchData = async () => {
    try {
      const response = await ApiService.get(
        `/mails?page=${page}&limit=0&search=${search}`
      );
      // const response = await MailUseCase.getDataUseCase({
      //   page: page,
      //   limit: 10,
      //   search: search,
      // });
      setData(response.data.data);
      // setPaging(response.paging);
    } catch (error) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  // Create new data item
  const addData = async (data: MailCreateEntities) => {
    setLoading(true);
    console.log(data);
    await ApiService.post(`/mails`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
      .then((res: any) => {
        SuccessHandlingUtils(res.data);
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

  const editData = async (updatedItem: MailUpdateEntities) => {
    if (!detailData) return;
    setLoading(true);
    await ApiService.put(`/mails/${detailData.id}`, updatedItem, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
      .then((res: any) => {
        SuccessHandlingUtils(res.data);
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

  const deleteData = async () => {
    setLoading(true);
    await ApiService.delete(`mails/${detailData?.id}`)
      .then((res: any) => {
        SuccessHandlingUtils(res.data);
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
    // paging,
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
