import { useEffect, useState } from "react";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";
import ModalInfoComponent from "../../components/Atom/Modal/ModalInfoComponent";
import { TextFilterComponent } from "../../components/Atom/Filter/TextFilterComponent";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import OrderForm from "../../components/Molecule/Form/OrderForm";
import { OrderHooks } from "../../hooks/OrderHooks";
import { JasaHooks } from "../../hooks/MasterData/JasaHooks";
import { AssignHooks } from "../../hooks/AssignHooks";
import AssignForm from "../../components/Molecule/Form/AssignForm";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataOrder } from "../../../data/utils/data/BreadCumbsData";
import { SelectSearchInput } from "../../components/Atom/InputField/selectSearchInput";
import { OrderColumn } from "../../../domain/entities/order/OrderEntities";
import { OrderJasaEntities } from "../../../domain/entities/order/OrderJasaEntities";
import ModalDeleteComponent from "../../components/Atom/Modal/ModalDeleteComponent";
import { StatusModule } from "../../../domain/entities/master/StatusEntities";
import { StatusHooks } from "../../hooks/StatusHooks";

const OrderPage = () => {
  const dispatch = useDispatch();
  const {
    data,
    loading,
    addData,
    isModalOpen,
    createModal,
    editModalOpen,
    setSearchJasa,
    setSearch,
    editModal,
    editData,
    deleteModal,
    deleteData,
    setDetailData,
    detailData,
    deleteModalOpen,
    paging,
    closeModal,
    closeModalOpen,
    setPage,
    setStatus,
    closedOrder,
    status,
  } = OrderHooks();

  const [detailDataOrderJasa, setDetailDataOrderJasa] =
    useState<OrderJasaEntities>();

  const {
    addAssign,
    deleteAssign,
    addModalAssignOpen,
    addModalAssign,
    loadingAssign,
    dataAssign,
    setOrderJasaIdAssign,
  } = AssignHooks();

  const {
      data: statusData,
      loading: statusLoading,
    } = StatusHooks(StatusModule.Order);

  const { dataJasa, loadingJasa } = JasaHooks();
  const [jasa, setJasa] = useState("");

  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const currentPage = paging?.pageNow;

  useEffect(() => {
    dispatch(routePageName("Order"));
    setOrderJasaIdAssign(detailDataOrderJasa?.id);
    if (jasa) {
      setSearchJasa(jasa);
    } else {
      setSearchJasa("");
    }
    if (status) {
      setStatus(status);
    } else {
      setStatus("");
    }
  }, [detailDataOrderJasa, jasa, status]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataOrder} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Order management</h5>
          <div className="w-100">
            <BasicButtonComponent onClick={createModal}>
              + Tambah Order
            </BasicButtonComponent>
          </div>
        </div>
        <div className="flex gap-5 mt-4">
          <div className="w-1/4">
            <SelectSearchInput
              data={dataJasa}
              setData={setJasa}
              value={"ATTRIBUTE3"}
              label={"DESCRIPTION"}
              label2="ATTRIBUTE3"
              name="jasa"
              loading={loadingJasa}
              detailData={0}
              heightfull={false}
            />
          </div>
          <div className="w-1/4">
            <SelectSearchInput
              data={statusData}
              setData={setStatus}
              value={"name"}
              label={"name"}
              name="status order"
              loading={statusLoading}
              detailData={0}
              heightfull={false}
            />
          </div>
          <TextFilterComponent
            setSearch={setSearch}
            placeholder="Search Order"
          />
        </div>
        <div className="mt-5"></div>
        <TableComponent
          columns={OrderColumn}
          datas={data}
          popUp={(data) => {
            closeModal();
            setDetailData(data);
          }}
          deleteButton={deleteModal}
          detailData={setDetailData}
          detailData2={setDetailDataOrderJasa}
          assignOrder={addModalAssign}
          isLoading={loading}
          page={"Order"}
        />

        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <ModalComponent
        isOpen={isModalOpen}
        onClose={createModal}
        title={"Order"}
      >
        <OrderForm onSubmit={addData} loading={loading} />
      </ModalComponent>

      <ModalComponent
        isOpen={editModalOpen}
        onClose={editModal}
        title={"Edit Order"}
      >
        <OrderForm
          onSubmit={editData}
          data={detailDataOrderJasa?.Order}
          loading={loading}
        />
      </ModalComponent>

      {detailDataOrderJasa && (
        <ModalComponent
          isOpen={addModalAssignOpen}
          onClose={addModalAssign}
          title={"Assign Order"}
        >
          <AssignForm
            onSubmit={addAssign}
            dataDetail={detailDataOrderJasa}
            loadingForm={loadingAssign}
            deleteAssign={deleteAssign}
            allData={dataAssign}
          />
        </ModalComponent>
      )}

      <ModalDeleteComponent
        isOpen={deleteModalOpen}
        onClose={deleteModal}
        title={"Delete User"}
        data={detailData}
        submit={deleteData}
      >
        test
      </ModalDeleteComponent>
      <ModalInfoComponent
        isOpen={closeModalOpen}
        onClose={closeModal}
        title={"Close Order"}
        data={detailData}
        submit={closedOrder}
      >
        test
      </ModalInfoComponent>
    </div>
  );
};
export default OrderPage;
