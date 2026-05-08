import { useEffect, useState } from "react";
import { TableComponent } from "../../components/Atom/Table/tableComponent";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import { useDispatch, useSelector } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";
import { SelectInput } from "../../components/Atom/InputField/SelectInput";
import { ScheduleYearlyHooks } from "../../hooks/ScheduleYearlyHooks";
import { ScheduleYearlyPageMetadata, ScheduleYearlyTableColumns } from "../../../domain/entities/supervision/ScheduleYearlyEntities";
import { useSidebarAccess } from "../../hooks/global/AccessRightsHooks";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaWrench } from "react-icons/fa";
import { useChainedState } from "../../hooks/global/ChainedStateHooks";
import { QuerySidebarFilter } from "../../../domain/entities/master/QuerySidebarEntities";
import { BadgeComponent } from "../../components/Atom/View/BadgeComponent";
import { convertHexToRGBA } from "../../../data/utils/hex_utils";
import { ScheduleYearlyHeaderDetailHooks } from "../../hooks/ScheduleYearlyHeaderHooks";

const ScheduleYearlyPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const access = useSidebarAccess();
  const auth = useSelector((state: any) => state.authReducer.auth);

  const {
    data: headerData,
    loading: headerLoading,
    setSearchYear,
    setSearchUnitId,
    yearsList,
    unitsList,
    loadingUnitsList
  } = ScheduleYearlyHeaderDetailHooks();

  const {
    data,
    loading: dataLoading,
    paging,
    setPage,
    setSearchHeaderId,
  } = ScheduleYearlyHooks(headerData?.id);

  const [year, setYear] = useChainedState([setSearchYear], new Date().getFullYear());
  const [unitId, setUnitId] = useChainedState([setSearchUnitId], parseInt(auth.unitId));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearchHeaderId(headerData?.id)
  }, [headerData]);

  useEffect(() => {
    setLoading(headerLoading || dataLoading);
  }, [headerLoading, dataLoading])

  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const currentPage = paging?.pageNow;

  useEffect(() => {
    dispatch(routePageName(ScheduleYearlyPageMetadata.name));
  }, [dispatch]);

  const breadcrumbYearlySchedule = [{ name: ScheduleYearlyPageMetadata.slug, path: "#" }];

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl">
      <Breadcrumbs paths={breadcrumbYearlySchedule} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className="w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Jadwal Supervisi Tahunan</h5>
          {access?.create && (
            <div className="w-100">
              <BasicButtonComponent onClick={() => {
                navigate(`/${ScheduleYearlyPageMetadata.path}/create`)
              }}>
                + Tambah Jadwal
              </BasicButtonComponent>
            </div>
          )}
        </div>
        <div className="flex gap-5 mt-4 justify-between">
          <div className="flex gap-5 w-3/5">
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
                setData={setYear}
                detailData={year}
                keyInput={"year"}
                column={"year"}
                title="Tahun"
                loading={loading}
              />
            </div>
          </div>

          <div className="w-100 flex flex-col items-end gap-3 mt-5">
            {headerData && headerData.Status && (access?.validate || access?.approve) && (
              <BadgeComponent
                badgeColor={convertHexToRGBA(headerData.Status.color || "", 0.2)}
                textColor={headerData.Status.textColor || ""}
              >
                {headerData.Status.name}
              </BadgeComponent>
            )}
            {((data.length > 0 && headerData) && (access?.update || access?.approve)) && (
              <div className="w-100 flex gap-2 items-start">
                {access?.approve && (
                  <BasicButtonComponent
                    colorTheme={"confirm"}
                    onClick={() => {

                    }}>
                    <span className="gap-2 inline-flex items-center pl-1">
                      <FaCheckCircle />Approve
                    </span>
                  </BasicButtonComponent>
                )}
                {access?.update && (
                  <BasicButtonComponent onClick={() => {
                    navigate(`/${ScheduleYearlyPageMetadata.path}/${headerData.id}`)
                  }}>
                    <span className="gap-2 inline-flex items-center pl-1">
                      <FaWrench />Edit
                    </span>
                  </BasicButtonComponent>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="mt-5"></div>
        <TableComponent
          columns={ScheduleYearlyTableColumns}
          datas={data}
          detailData={() => { }}
          isLoading={loading}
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

export default ScheduleYearlyPage;