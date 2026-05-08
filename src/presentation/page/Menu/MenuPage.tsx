import { useEffect, useState } from "react";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";
import ModalDeleteComponent from "../../components/Atom/Modal/ModalDeleteComponent";
import { TextFilterComponent } from "../../components/Atom/Filter/TextFilterComponent";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import MenuForm from "../../components/Molecule/Form/MenuForm";
import { MenuHooks } from "../../hooks/MenuHooks";
import { MenuColumn } from "../../../domain/entities/menu/MenuEntities";
import { JasaHooks } from "../../hooks/MasterData/JasaHooks";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataWorksheet } from "../../../data/utils/data/BreadCumbsData";
import { SelectSearchInput } from "../../components/Atom/InputField/selectSearchInput";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";

const MenuPage = () => {
  const dispatch = useDispatch();
  const {
    data,
    loadingMenu,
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
    setSearchJasa,
  } = MenuHooks();

  const { dataJasa, loadingJasa } = JasaHooks();

  const [jasa, setJasa] = useState("");
  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const currentPage = paging?.pageNow;

  useEffect(() => {
    dispatch(routePageName("Worksheet"));
    if (jasa) {
      setSearchJasa(jasa);
    } else {
      setSearchJasa("");
    }
  }, [jasa]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataWorksheet} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Template management</h5>
          <div className="w-100">
            <BasicButtonComponent onClick={createModal}>
              + Tambah Template
            </BasicButtonComponent>
          </div>
        </div>
        <div className="flex gap-5 mt-4">
          <div className="max-w-[400px] w-full max-h-[100px]">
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
          <TextFilterComponent
            setSearch={setSearch}
            placeholder="Search Menu"
          />
        </div>
        <div className="mt-5"></div>
        <TableComponent
          columns={MenuColumn}
          datas={data}
          editButton={editModal}
          deleteButton={deleteModal}
          detailData={setDetailData}
          isLoading={loadingMenu}
        />

        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <ModalComponent isOpen={isModalOpen} onClose={createModal} title={"Menu"}>
        <MenuForm onSubmit={addData} loading={loadingMenu} />
      </ModalComponent>

      <ModalComponent
        isOpen={editModalOpen}
        onClose={editModal}
        title={"Edit Menu"}
      >
        <MenuForm onSubmit={editData} data={detailData} loading={loadingMenu} />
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

export default MenuPage;
