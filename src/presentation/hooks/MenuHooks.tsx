import { useState, useEffect } from "react";
import {
  MenuCreateEntities,
  MenuEntities,
  MenuPatchTemplateEntities,
  MenuUpdateEntities,
} from "../../domain/entities/menu/MenuEntities";

import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { MenuUseCase } from "../../domain/usecases/menu/MenuUseCase";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { MenuRepositoryImpl } from "../../data/repositories/menu/MenuRepositoryImpl";

export const MenuHooks = (menu?: MenuEntities, limit = 10, jasa = "") => {
  const menuRepository = new MenuRepositoryImpl();
  const menuUseCase = new MenuUseCase(menuRepository);
  const [data, setData] = useState<MenuEntities[]>([]);
  const [search, setSearch] = useState("");
  const [searchJasa, setSearchJasa] = useState(jasa);
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<MenuEntities | undefined>(menu);
  const [loadingMenu, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editModalOpen, setEditModal] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModal] = useState<boolean>(false);
  const [patchModalTempelateOpen, setPatchModalTempelate] =
    useState<boolean>(false);

  const createModal = () => setIsModalOpen(!isModalOpen);
  const editModal = () => setEditModal(!editModalOpen);
  const deleteModal = () => setDeleteModal(!deleteModalOpen);
  const changeData = () => setChange(!change);
  const patchModalTempelate = () =>
    setPatchModalTempelate(!patchModalTempelateOpen);

  // Fetch data when the component mounts
  useEffect(() => {
    fetchData();
  }, [change, search, page, searchJasa]);

  const fetchData = async () => {
    try {
      const response = await menuUseCase.getDataMenu({
        page: page,
        limit: limit,
        search: search,
        jasa: searchJasa,
      });
      setData(response.data);
      setPaging(response.paging);
    } catch (error) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  // Create new data item
  const addData = async (data: MenuCreateEntities) => {
    setLoading(true);
    await menuUseCase
      .CreateMenu(data)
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
        createModal();
        setLoading(false);
      });
  };

  const getDetailData = async (id: number) => {
    try {
      const res = await menuUseCase.getDetailMenu(id);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      ErrorHandlingUtils(err.response?.data);
      setError("Failed to detail data item");
    }
  };
  const editData = async (updatedItem: MenuUpdateEntities) => {
    setLoading(true);
    await menuUseCase
      .UpdateMenu(detailData?.id, updatedItem)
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
        setEditModal(false);
        setLoading(false);
      });
  };

  const deleteData = async (id: number) => {
    await menuUseCase
      .DeleteMenu(id)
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
        deleteModal();
        setLoading(false);
      });
  };

  const patchData = async (updatedItem: MenuPatchTemplateEntities) => {
    setLoading(true);
    await menuUseCase
      .PatchTemplateMenu(detailData?.id, updatedItem)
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
        patchModalTempelate();
        setLoading(false);
      });
  };

  return {
    data,
    loadingMenu,
    error,
    addData,
    setSearch,
    isModalOpen,
    createModal,
    deleteData,
    editModal,
    patchData,
    deleteModal,
    deleteModalOpen,
    editModalOpen,
    detailData,
    setPage,
    editData,
    setDetailData,
    paging,
    setSearchJasa,
    changeData,
    patchModalTempelate,
    patchModalTempelateOpen,
    getDetailData,
    change,
  };
};
