import { useEffect, useState } from "react";
import { TableComponent } from "../components/Atom/Table/tableComponent";
import PaginationComponent from "../components/Atom/Pagination/PaginationComponent";
import BasicButtonComponent from "../components/Atom/Button/BasicButton";
import ModalComponent from "../components/Atom/Modal/ModalComponent";
import RegisterUserForm from "../components/Molecule/Form/RegisterUserForm";
import { column } from "../../domain/entities/user/UserEntities";
import { UserHooks } from "../hooks/UserHooks";
import ModalDeleteComponent from "../components/Atom/Modal/ModalDeleteComponent";
import { TextFilterComponent } from "../components/Atom/Filter/TextFilterComponent";
import { useDispatch } from "react-redux";
import { routePageName } from "../../redux/actions/pageActions";
import { RoleUserHooks } from "../hooks/RoleUserHooks";
import { RoleHooks } from "../hooks/RoleHooks";
import { DropDownFilterComponent } from "../components/Atom/Filter/DropDownFilterComponent";
import Breadcrumbs from "../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataUser } from "../../data/utils/data/BreadCumbsData";

const UserPage = () => {
  const dispatch = useDispatch();
  const {
    data,
    loading,
    addData,
    isModalOpen,
    createModal,
    deleteModal,
    deleteModalOpen,
    editModalOpen,
    editModal,
    detailData,
    setDetailData,
    deleteData,
    editData,
    setSearch,
    paging,
    setPage,
    editDataStatus,
    changeData,
  } = UserHooks();

  const { addDataRoleUser, deleteRoleUser } = RoleUserHooks(changeData);
  const { data: dataRole } = RoleHooks();

  const [setRole] = useState("");
  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };

  const currentPage = paging?.pageNow;

  useEffect(() => {
    dispatch(routePageName("User"));
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataUser} />
      <div className="w-full h-fit lg:h-screen p-5 bg-surface dark:bg-darksurface1 ">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>User Management</h5>
          <div className="w-100">
            <BasicButtonComponent onClick={createModal}>
              + Tambah User
            </BasicButtonComponent>
          </div>
        </div>
        <div className="flex gap-5 mt-4">
          <div className="w-fit">
            <DropDownFilterComponent
              title="Pilih role"
              data={dataRole}
              setData={setRole}
              column={"name"}
              atribut={"name"}
            />
          </div>

          <TextFilterComponent
            setSearch={setSearch}
            placeholder="Search Email"
          />
        </div>
        <div className="mt-5 z-50 w-full">
          <TableComponent
            columns={column}
            datas={data}
            editButton={editModal}
            deleteButton={deleteModal}
            detailData={setDetailData}
            editedData={editDataStatus}
            addingField={addDataRoleUser}
            dataRole={dataRole}
            deleteRole={deleteRoleUser}
            isLoading={loading}
          />
        </div>

        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <ModalComponent isOpen={isModalOpen} onClose={createModal} title={"User"}>
        <RegisterUserForm onSubmit={addData} loading={loading} />
      </ModalComponent>

      <ModalComponent
        isOpen={editModalOpen}
        onClose={editModal}
        title={"Edit User"}
      >
        <RegisterUserForm
          onSubmit={editData}
          data={detailData}
          loading={loading}
        />
      </ModalComponent>

      <ModalDeleteComponent
        isOpen={deleteModalOpen}
        onClose={deleteModal}
        title={"Delete User"}
        data={detailData}
        submit={deleteData}
      >
        test
      </ModalDeleteComponent>
    </div>
  );
};

export default UserPage;
