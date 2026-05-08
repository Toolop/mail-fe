import { useEffect } from "react";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";
import ModalDeleteComponent from "../../components/Atom/Modal/ModalDeleteComponent";
import { useDispatch, useSelector } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";
import { SelectInput } from "../../components/Atom/InputField/SelectInput";
import { ScheduleMonthlyHooks } from "../../hooks/ScheduleMonthlyHooks";
import ScheduleMonthlyForm from "../../components/Molecule/Form/ScheduleMonthlyForm";
import { ModalDetailComponent } from "../../components/Atom/Modal/ModalDetailComponent";
import { ScheduleMonthlyDetailColumns, ScheduleMonthlyTableColumns } from "../../../domain/entities/supervision/ScheduleMonthlyEntities";
import { useSidebarAccess } from "../../hooks/global/AccessRightsHooks";
import { SupervisionMonthsList } from "../../../domain/entities/supervision/SupervisionEntities";
import { QuerySidebarFilter } from "../../../domain/entities/master/QuerySidebarEntities";
import { useChainedState } from "../../hooks/global/ChainedStateHooks";

const ScheduleMonthlyPage = () => {
  const dispatch = useDispatch();
  const access = useSidebarAccess();
  const auth = useSelector((state: any) => state.authReducer.auth);

  const {
    data,
    addData,
    editData,
    deleteData,
    detailData,
    setDetailData,
    detailModalOpen,
    detailModal,
    isModalOpen,
    createModal,
    deleteModal,
    deleteModalOpen,
    editModalOpen,
    editModal,
    loading,
    paging,
    setPage,
    setSearchDateValues,
    yearsList,
    setSearchUnitId,
    unitsList,
    loadingUnitsList,
  } = ScheduleMonthlyHooks()

  const [unitId, setUnitId] = useChainedState([setSearchUnitId], parseInt(auth.unitId));

  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const currentPage = paging?.pageNow;

  useEffect(() => {
    dispatch(routePageName("Supervisi"));
  }, [dispatch]);

  const breadcrumbMonthlySchedule = [{ name: "jadwal bulanan", path: "#" }];

  const popDetailModal = (row: any) => {
    setDetailData(row);
    detailModal();
  }

  useEffect(() => {
    if (unitId) {
      setSearchUnitId(unitId)
    }
  }, [unitId, setSearchUnitId])

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbMonthlySchedule} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Jadwal Supervisi Bulanan</h5>
          {access?.create && <div className="w-100">
            <BasicButtonComponent onClick={createModal}>
              + Tambah Jadwal
            </BasicButtonComponent>
          </div>}
        </div>
        <div className="flex gap-5 mt-4">
          {access?.QuerySidebar?.query !== QuerySidebarFilter.UnitKerja && (
            <div className="max-w-[400px] w-full max-h-[100px]">
              <SelectInput
                data={unitsList}
                setData={setUnitId}
                detailData={unitId}
                keyInput={"id"}
                column={"name"}
                title="Unit Kerja"
                loading={loadingUnitsList}
                defaultValue={"Unit Kerja"}
              />
            </div>
          )}
          <div className="max-w-[400px] w-fit min-w-[100px] max-h-[100px]">
            <SelectInput
              data={yearsList}
              setData={(value) => setSearchDateValues(undefined, value)}
              detailData={new Date().getFullYear()}
              keyInput={"year"}
              column={"year"}
              title="Tahun"
            />
          </div>
          <div className="max-w-[400px] w-fit min-w-[100px] max-h-[100px]">
            <SelectInput
              data={SupervisionMonthsList}
              setData={(value) => setSearchDateValues(value, undefined)}
              detailData={new Date().getMonth() + 1}
              keyInput={"month"}
              column={"name"}
              title="Bulan"
            />
          </div>
        </div>
        <div className="mt-5"></div>
        <TableComponent
          columns={ScheduleMonthlyTableColumns}
          datas={data}
          editButton={editModal}
          deleteButton={deleteModal}
          detailData={setDetailData}
          popUp={(row) => popDetailModal(row)}
          isLoading={loading}
        />

        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <ModalDetailComponent
        isOpen={detailModalOpen}
        onClose={detailModal}
        columns={ScheduleMonthlyDetailColumns}
        data={detailData}
        title={"Detail Jadwal"}
      />

      <ModalComponent isOpen={isModalOpen} onClose={createModal} title={"Jadwal Bulanan"}>
        <ScheduleMonthlyForm onSubmit={addData} loading={loading} />
      </ModalComponent>

      <ModalComponent
        isOpen={editModalOpen}
        onClose={editModal}
        title={"Edit Jadwal Bulanan"}
      >
        <ScheduleMonthlyForm onSubmit={editData} data={detailData} loading={loading} />
      </ModalComponent>

      <ModalDeleteComponent
        isOpen={deleteModalOpen}
        onClose={deleteModal}
        title={"Delete Jadwal Bulanan"}
        data={detailData}
        submit={deleteData}
      >
        test
      </ModalDeleteComponent>
    </div>
  );
};

export default ScheduleMonthlyPage;