import { useEffect } from "react";

import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import ButtonComponent from "../../components/Atom/Button/LoadingButton";
import { FaSync } from "react-icons/fa";
import { SubPortofolioHooks } from "../../hooks/MasterData/SubPortofolioHooks";
import { SubPortofoliocolumn } from "../../../domain/entities/master/SubPortofolioEntities";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataSubPortofilio } from "../../../data/utils/data/BreadCumbsData";

const SubPortofolioPage = () => {
  const dispatch = useDispatch();

  const { dataSubPortofolio, setDetailData, loadingSubPorto, syncData } =
    SubPortofolioHooks();
  useEffect(() => {
    dispatch(routePageName("Master Data/Sub Porto"));
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataSubPortofilio} />

      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Sub Portofolio management</h5>
          <div className="w-100">
            <ButtonComponent
              loading={loadingSubPorto}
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
          columns={SubPortofoliocolumn}
          datas={dataSubPortofolio}
          detailData={setDetailData}
          isLoading={loadingSubPorto}
        />
        {/* <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        /> */}
      </div>
    </div>
  );
};

export default SubPortofolioPage;
