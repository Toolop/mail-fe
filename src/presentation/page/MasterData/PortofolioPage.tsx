import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import { PortofolioHooks } from "../../hooks/MasterData/PortofolioHooks";
import { Portofoliocolumn } from "../../../domain/entities/master/PortofolioEntities";
import ButtonComponent from "../../components/Atom/Button/LoadingButton";
import { FaSync } from "react-icons/fa";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataPortofolio } from "../../../data/utils/data/BreadCumbsData";

const PortofolioPage = () => {
  const dispatch = useDispatch();

  const { dataPortofolio, setDetailData, loadingPorto, syncData } =
    PortofolioHooks();
  useEffect(() => {
    dispatch(routePageName("Master Data/Portofolio"));
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataPortofolio} />

      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Portofolio management</h5>
          <div className="w-100">
            <ButtonComponent
              loading={loadingPorto}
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
        <div className="mt-5"></div>

        <TableComponent
          columns={Portofoliocolumn}
          datas={dataPortofolio}
          detailData={setDetailData}
          isLoading={loadingPorto}
        />
      </div>
      {/* <PaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      /> */}
    </div>
  );
};

export default PortofolioPage;
