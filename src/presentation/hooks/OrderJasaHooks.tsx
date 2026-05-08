import { useState, useEffect } from "react";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { OrderJasaRepositoryImpl } from "../../data/repositories/order/OrderJasaRepositoryImpl";
import { OrderJasaUseCase } from "../../domain/usecases/order/OrderJasaUseCase";
import {
  OrderJasaCreateEntities,
  OrderJasaEntities,
  OrderJasaUpdateEntities,
} from "../../domain/entities/order/OrderJasaEntities";
import {
  OrderCreateEntities,
  OrderUpdateEntities,
} from "../../domain/entities/order/OrderEntities";
import { OrderRepositoryImpl } from "../../data/repositories/order/OrderRepositoryImpl";
import { OrderUseCase } from "../../domain/usecases/order/OrderUseCase";

export const OrderJasaHooks = () => {
  const OrderJasaRepository = new OrderJasaRepositoryImpl();
  const orderJasaUseCase = new OrderJasaUseCase(OrderJasaRepository);
  const orderRepository = new OrderRepositoryImpl();
  const orderUseCase = new OrderUseCase(orderRepository);
  const [dataOrderJasa, setData] = useState<OrderJasaEntities[]>([]);
  const [searchOrderJasa, setSearchOrderJasa] = useState("");
  const [changeOrderJasa, setChangeOrderJasa] = useState(false);
  const [pageOrderJasa, setPageOrderJasa] = useState(1);
  const [pagingOrderJasa, setPagingOrderJasa] = useState<PagingEntities>();
  const [detailDataOrderJasa, setDetailDataOrderJasa] =
    useState<OrderJasaEntities>();
  const [status, setStatus] = useState<string>("");
  const [loadingOrderJasa, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpenOrderJasa, setIsModalOpenOrderJasa] =
    useState<boolean>(false);
  const [editModalOpenOrderJasa, setEditModalOrderJasa] =
    useState<boolean>(false);
  const [deleteModalOpenOrderJasa, setDeleteModalOrderJasa] =
    useState<boolean>(false);
  const [jasa, setSearchJasaOrderJasa] = useState("");
  const [isModalOpenOrder, setIsModalOpenOrder] = useState<boolean>(false);
  const [editModalOpenOrder, setEditModalOrder] = useState<boolean>(false);

  const createModalOrderJasa = () =>
    setIsModalOpenOrderJasa(!isModalOpenOrderJasa);
  const createModalOrder = () => setIsModalOpenOrder(!isModalOpenOrder);
  const editModalOrderJasa = () =>
    setEditModalOrderJasa(!editModalOpenOrderJasa);
  const deleteModalOrderJasa = () =>
    setDeleteModalOrderJasa(!deleteModalOpenOrderJasa);
  const changedataOrderJasa = () => setChangeOrderJasa(!changeOrderJasa);
  const editModalOrder = () => setEditModalOrder(!editModalOpenOrder);

  // Fetch data when the component mounts
  useEffect(() => {
    fetchdataOrderJasa();
  }, [changeOrderJasa, pageOrderJasa, jasa, searchOrderJasa, status]);

  const fetchdataOrderJasa = async () => {
    try {
      const response = await orderJasaUseCase.getDataOrderJasa({
        page: pageOrderJasa,
        limit: 10,
        search: searchOrderJasa,
        jasa: jasa,
        status,
      });
      setData(response.data);
      setPagingOrderJasa(response.paging);
    } catch (error) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  // Create new data item
  const addDataOrderJasa = async (data: OrderJasaCreateEntities) => {
    setLoading(true);
    await orderJasaUseCase
      .CreateOrderJasa(data)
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
        setChangeOrderJasa(!changeOrderJasa);
        createModalOrderJasa();
        setLoading(false);
      });
  };

  const editDataOrderJasa = async (updatedItem: OrderJasaUpdateEntities) => {
    setLoading(true);
    await orderJasaUseCase
      .UpdateOrderJasa(detailDataOrderJasa?.id, updatedItem)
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
        setChangeOrderJasa(!changeOrderJasa);
        setEditModalOrderJasa(false);
        setLoading(false);
      });
  };

  const deleteDataOrderJasa = async (id: number) => {
    setLoading(true);
    await orderJasaUseCase
      .DeleteOrderJasa(id)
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
        setChangeOrderJasa(!changeOrderJasa);
        deleteModalOrderJasa();
        setLoading(false);
      });
  };

  const addDataOrder = async (data: OrderCreateEntities) => {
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
        setChangeOrderJasa(!changeOrderJasa);
        createModalOrder();
        setLoading(false);
      });
  };

  const editDataOrder = async (updatedItem: OrderUpdateEntities) => {
    setLoading(true);
    await orderUseCase
      .UpdateOrder(detailDataOrderJasa?.id, updatedItem)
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
        setChangeOrderJasa(!changeOrderJasa);
        editModalOrder();
        setLoading(false);
      });
  };

  return {
    dataOrderJasa,
    loadingOrderJasa,
    error,
    addDataOrderJasa,
    setSearchJasaOrderJasa,
    isModalOpenOrderJasa,
    createModalOrder,
    createModalOrderJasa,
    deleteDataOrderJasa,
    editModalOrderJasa,
    deleteModalOrderJasa,
    deleteModalOpenOrderJasa,
    editModalOpenOrderJasa,
    detailDataOrderJasa,
    setPageOrderJasa,
    editDataOrderJasa,
    setDetailDataOrderJasa,
    pagingOrderJasa,
    changedataOrderJasa,
    setSearchOrderJasa,
    addDataOrder,
    editDataOrder,
    editModalOrder,
    setStatus,
    status,
  };
};
