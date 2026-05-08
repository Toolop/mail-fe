import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { permissionDataDashboard } from "../../../data/utils/data/BreadCumbsData";
import { RoleHooks } from "../../hooks/RoleHooks";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import { TextFilterComponent } from "../../components/Atom/Filter/TextFilterComponent";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";
import { RoleSidebarColumns } from "../../../domain/entities/user/RoleSidebarEntities";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";
import RegisterRoleForm from "../../components/Molecule/Form/RegisterRoleForm";
import ModalDeleteComponent from "../../components/Atom/Modal/ModalDeleteComponent";

const PermissionPage = () => {
  const dispatch = useDispatch();

  const {
    data,
    loading,
    setSearch,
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
  } = RoleHooks();

  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const currentPage = paging?.pageNow;

  useEffect(() => {
    dispatch(routePageName("Permission"));
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={permissionDataDashboard} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Permission Management</h5>
          <div className="w-100">
            <BasicButtonComponent onClick={createModal}>
              + Tambah Role
            </BasicButtonComponent>
          </div>
        </div>

        <div className="flex gap-5 mt-4">
          <TextFilterComponent
            setSearch={setSearch}
            placeholder="Search Role"
          />
        </div>
        <div className="mt-5"></div>

        <TableComponent
          columns={RoleSidebarColumns}
          datas={data}
          detailData={setDetailData}
          editButton={editModal}
          deleteButton={deleteModal}
          isLoading={loading}
        />

        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />

        <ModalComponent
          isOpen={createModalOpen}
          onClose={createModal}
          title={"Role"}
        >
          <RegisterRoleForm onSubmit={addData} loading={loading} />
        </ModalComponent>

        <ModalComponent
          isOpen={editModalOpen}
          onClose={editModal}
          title={"Edit Role"}
        >
          <RegisterRoleForm
            onSubmit={editData}
            data={detailData}
            loading={loading}
          />
        </ModalComponent>

        <ModalDeleteComponent
          isOpen={deleteModalOpen}
          onClose={deleteModal}
          title={"Delete Role"}
          data={detailData}
          submit={deleteData}
        >
          test
        </ModalDeleteComponent>
      </div>
    </div>
  );
};

export default PermissionPage;
