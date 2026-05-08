import { useState, useEffect } from "react";
import { UserEntities } from "../../domain/entities/user/UserEntities";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { SidebarRepositoryImpl } from "../../data/repositories/master/SidebarRepositoryImp";
import { SidebarUseCase } from "../../domain/usecases/master/SidebarUseCase";
import { SidebarEntities } from "../../domain/entities/user/SidebarEntitites";

export const SidebarHooks = () => {
  const sidebarRepository = new SidebarRepositoryImpl();
  const sidebarUseCase = new SidebarUseCase(sidebarRepository);

  const [data, setData] = useState<SidebarEntities[]>([]);
  const [search, setSearch] = useState("");
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<UserEntities>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editModalOpen, setEditModal] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModal] = useState<boolean>(false);

  const createModal = () => setIsModalOpen(!isModalOpen);
  const editModal = () => setEditModal(!editModalOpen);
  const deleteModal = () => setDeleteModal(!deleteModalOpen);

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await sidebarUseCase.getDataUseCase();
        setData(response.data);
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [change, search, page]);

  return {
    data,
    loading,
    error,
    setSearch,
    isModalOpen,
    createModal,
    editModal,
    deleteModal,
    deleteModalOpen,
    editModalOpen,
    detailData,
    setPage,
    setDetailData,
    paging,
    setChange,
  };
};
