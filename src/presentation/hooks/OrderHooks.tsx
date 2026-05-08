import { useState, useEffect } from "react";
import {
  OrderCreateEntities,
  OrderEntities,
  OrderUpdateEntities,
} from "../../domain/entities/order/OrderEntities";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { OrderRepositoryImpl } from "../../data/repositories/order/OrderRepositoryImpl";
import { OrderUseCase } from "../../domain/usecases/order/OrderUseCase";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";

export const OrderHooks = () => {
  const orderRepository = new OrderRepositoryImpl();
  const orderUseCase = new OrderUseCase(orderRepository);
  const [data, setData] = useState<OrderEntities[]>([]);
  const [search, setSearch] = useState("");
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [paging, setPaging] = useState<PagingEntities>();
  const [detailData, setDetailData] = useState<OrderEntities>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editModalOpen, setEditModal] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModal] = useState<boolean>(false);
  const [jasa, setSearchJasa] = useState("");
  const [loadingOrderERP, setLoadingOrderERP] = useState(false);
  const [closeModalOpen, setCloseModal] = useState<boolean>(false);
  const [status, setStatus] = useState<string>("");

  const createModal = () => setIsModalOpen(!isModalOpen);
  const editModal = () => setEditModal(!editModalOpen);
  const deleteModal = () => setDeleteModal(!deleteModalOpen);
  const changeData = () => setChange(!change);
  const closeModal = () => setCloseModal(!closeModalOpen);

  // Fetch data when the component mounts
  useEffect(() => {
    console.log(status);
    fetchData();
  }, [change, search, page, jasa, status]);

  const fetchData = async () => {
    try {
      const response = await orderUseCase.getDataOrder({
        page: page,
        limit: 10,
        search: search,
        jasa: jasa,
        status: status,
      });
      setData(response.data);
      setPaging(response.paging);
    } catch (error) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const getDataERPOrderDetail = async (nomor_order: string) => {
    setLoadingOrderERP(true);
    try {
      const res = await orderUseCase.GetDetailOrderERP({
        nomor_order: nomor_order,
      });
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.log(err);
      if (err.code === "ECONNABORTED") {
        ErrorHandlingUtils({
          status: "Pengmabilan gagal",
          message: "Request timed out. Please try again later.",
        });
      } else if (err.response?.data?.code === 404) {
        ErrorHandlingUtils({
          status: "pengambilan gagal",
          message: "Data Order tidak ada",
        });
      } else {
        ErrorHandlingUtils(err.response);
      }
    } finally {
      setLoadingOrderERP(false);
    }
  };

  // Create new data item
  const addData = async (data: OrderCreateEntities) => {
    setLoading(true);
    await orderUseCase
      .CreateOrder(data)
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
        createModal();
        setLoading(false);
      });
  };

  const editData = async (updatedItem: OrderUpdateEntities) => {
    setLoading(true);
    await orderUseCase
      .UpdateOrder(detailData?.id, updatedItem)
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

  const closedOrder = async () => {
    setLoading(true);
    await orderUseCase
      .CloseOrder(detailData?.id)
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
    setLoading(true);
    await orderUseCase
      .DeleteOrder(id)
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
        setLoading(false);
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
    paging,
    changeData,
    setSearchJasa,
    change,
    getDataERPOrderDetail,
    loadingOrderERP,
    closedOrder,
    closeModal,
    closeModalOpen,
    setStatus,
    status,
  };
};
