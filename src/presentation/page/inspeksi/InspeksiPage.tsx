import { useEffect, useState } from "react";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";
import ModalDeleteComponent from "../../components/Atom/Modal/ModalDeleteComponent";
import { TextFilterComponent } from "../../components/Atom/Filter/TextFilterComponent";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import OrderForm from "../../components/Molecule/Form/OrderForm";
import { OrderHooks } from "../../hooks/OrderHooks";
import { JasaHooks } from "../../hooks/MasterData/JasaHooks";
import { AssignHooks } from "../../hooks/AssignHooks";
import AssignForm from "../../components/Molecule/Form/AssignForm";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { SelectSearchInput } from "../../components/Atom/InputField/selectSearchInput";
import { OrderJasaColumn } from "../../../domain/entities/order/OrderJasaEntities";
import { OrderJasaHooks } from "../../hooks/OrderJasaHooks";
import { StatusModule } from "../../../domain/entities/master/StatusEntities";
import { StatusHooks } from "../../hooks/StatusHooks";

const InspeksiUserPage = () => {
  const dispatch = useDispatch();
  const {
    loading,
    addData,
    isModalOpen,
    createModal,
    editModalOpen,
    editModal,
    editData,
  } = OrderHooks();

  const {
    dataOrderJasa,
    loadingOrderJasa,
    deleteModalOrderJasa,
    deleteDataOrderJasa,
    pagingOrderJasa,
    setPageOrderJasa,
    setDetailDataOrderJasa,
    deleteModalOpenOrderJasa,
    detailDataOrderJasa,
    setSearchOrderJasa,
    setSearchJasaOrderJasa,
    setStatus,
    status,
  } = OrderJasaHooks();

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
  const totalPages = pagingOrderJasa?.totalPage;
  const handlePageChange = (page: number) => {
    setPageOrderJasa(page);
  };
  const currentPage = pagingOrderJasa?.pageNow;
  const breadcrumbDataInspeksi = [{ name: "inspeksi", path: "#" }];

  useEffect(() => {
    dispatch(routePageName("Inspeksi"));
    setOrderJasaIdAssign(detailDataOrderJasa?.id);
    if (jasa) {
      setSearchJasaOrderJasa(jasa);
    } else {
      setSearchJasaOrderJasa("");
    }
    if (status) {
      setStatus(status);
    } else {
      setStatus("");
    }
  }, [detailDataOrderJasa, jasa, status]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataInspeksi} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Inspeksi Lapangan</h5>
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
            setSearch={setSearchOrderJasa}
            placeholder="Search Order"
          />
        </div>
        <div className="mt-5"></div>
        <TableComponent
          columns={OrderJasaColumn}
          datas={dataOrderJasa}
          detailData={setDetailDataOrderJasa}
          assign={addModalAssign}
          isLoading={loadingOrderJasa}
          page={"Inspeksi"}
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

      <ModalDeleteComponent
        isOpen={deleteModalOpenOrderJasa}
        onClose={deleteModalOrderJasa}
        title={"Delete User"}
        data={detailDataOrderJasa}
        submit={deleteDataOrderJasa}
      >
        test
      </ModalDeleteComponent>
    </div>
  );
};
export default InspeksiUserPage;
