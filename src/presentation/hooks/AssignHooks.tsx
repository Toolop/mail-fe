import { useEffect, useMemo, useState } from "react";
import { AssignRepositoryImpl } from "../../data/repositories/order/AssignRepositoryImpl";
import { AssignUseCase } from "../../domain/usecases/user/AssignUseCase";
import {
  AssignCreateEntities,
  AssignEntities,
} from "../../domain/entities/auth/AssignEntities";
import { ErrorHandlingUtils } from "../../data/utils/error_handling_utils";
import { SuccessHandlingUtils } from "../../data/utils/success_handling_utils";
import { PagingEntities } from "../../domain/entities/global/PagingEntities";

export const AssignHooks = (limit = 0) => {
  const assignRepository = useMemo(() => new AssignRepositoryImpl(), []);
  const assignUseCase = useMemo(
    () => new AssignUseCase(assignRepository),
    [assignRepository]
  );
  const [dataAssign, setData] = useState<AssignEntities[]>([]);
  const [addModalAssignOpen, setAddAssignModal] = useState<boolean>(false);
  const [change, setChange] = useState(false);
  const [loadingAssign, setLoading] = useState(true);
  const [searchAssign, setSeachAssign] = useState<string | undefined>("");
  const [error, setError] = useState<string | null>(null);
  const addModalAssign = () => setAddAssignModal(!addModalAssignOpen);
  const [pageAssign, setPage] = useState(1);
  const [pagingAssign, setPaging] = useState<PagingEntities>();
  const [orderJasaId, setOrderJasaIdAssign] = useState<number | undefined>();
  const [userId, setUserIdAssign] = useState<number | undefined>();

  useEffect(() => {
    fetchData();
  }, [change, searchAssign, orderJasaId, userId]);

  const fetchData = async () => {
    try {
      const response = await assignUseCase.getDataUseCase({
        orderJasaId: orderJasaId,
        page: pageAssign,
        limit: limit,
        search: "",
        userId: userId,
      });
      setPaging(response.paging);
      setData(response.data);
    } catch (error) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };
  const addAssign = async (data: AssignCreateEntities) => {
    setLoading(true);
    await assignUseCase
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
        setChange(!change);
        setLoading(false);
      });
  };

  const deleteAssign = async (id: number) => {
    setLoading(true);
    await assignUseCase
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
        setError("Failed to create item");
      })
      .finally(() => {
        setChange(!change);
        setLoading(false);
      });
  };

  return {
    dataAssign,
    addModalAssign,
    addModalAssignOpen,
    addAssign,
    deleteAssign,
    error,
    loadingAssign,
    setSeachAssign,
    pageAssign,
    pagingAssign,
    setPage,
    setOrderJasaIdAssign,
    setUserIdAssign,
  };
};
