import { useEffect } from "react";

import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import ButtonComponent from "../../components/Atom/Button/LoadingButton";
import { FaSync } from "react-icons/fa";
import { JasaColumn } from "../../../domain/entities/master/JasaEntities";
import { JasaHooks } from "../../hooks/MasterData/JasaHooks";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataJasa } from "../../../data/utils/data/BreadCumbsData";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";
import { TextFilterComponent } from "../../components/Atom/Filter/TextFilterComponent";

const JasaPage = () => {
  const dispatch = useDispatch();

  const {
    dataJasa,
    setDetailData,
    loadingJasa,
    syncData,
    paging,
    setPage,
    setSearch,
  } = JasaHooks(10);

  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const currentPage = paging?.pageNow;

  useEffect(() => {
    dispatch(routePageName("Master Data/Jasa"));
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataJasa} />

      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Jasa management</h5>
          <div className="w-100">
            <ButtonComponent
              loading={loadingJasa}
              onClick={() => {
                syncData();
              }}
            >
              <div className="flex gap-3 items-center justify-center">
                <FaSync />
                Sync Data
              </div>
            </ButtonComponent>
          </div>
        </div>
        <div className="flex gap-5 mt-4 mb-4">
          <TextFilterComponent
            setSearch={setSearch}
            placeholder="Search Jasa"
          />
        </div>

        <TableComponent
          columns={JasaColumn}
          datas={dataJasa}
          detailData={setDetailData}
          isLoading={loadingJasa}
        />
        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default JasaPage;
