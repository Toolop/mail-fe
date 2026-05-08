import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import { useEffect } from "react";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import ScheduleYearlyForm from "../../components/Molecule/Form/ScheduleYearlyForm";
import { ScheduleYearlyHooks } from "../../hooks/ScheduleYearlyHooks";
import { ScheduleYearlyPageMetadata } from "../../../domain/entities/supervision/ScheduleYearlyEntities";
import { useParams } from "react-router-dom";
import { ScheduleYearlyHeaderDetailHooks } from "../../hooks/ScheduleYearlyHeaderHooks";
import LoadingTruckComponent from "../../components/Atom/NullData/LoadingTruckComponent";

const ScheduleYearlySettingPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams<{ id: string }>();

  const {
    data,
    loading: dataLoading,
  } = ScheduleYearlyHeaderDetailHooks(id ? Number(id) : undefined);

  const {
    upsertData,
    loading: submitLoading,
    yearsList
  } = ScheduleYearlyHooks();

  useEffect(() => {
    dispatch(routePageName(ScheduleYearlyPageMetadata.name));
  }, []);

  const breadcrumbYearlySchedule = [
    { name: ScheduleYearlyPageMetadata.slug, path: `/${ScheduleYearlyPageMetadata.path}` },
    { name: id ? `${data?.unitName} - ${data?.year}` : "create", path: "#" },
  ];

  return (
    <>
      {id && dataLoading ?
        <LoadingTruckComponent size="full" />
        :
        <div className="flex flex-col gap-5 w-full rounded-2xl">
          <Breadcrumbs paths={breadcrumbYearlySchedule} />
          <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
            <div className="w-full flex gap-5 flex-wrap  items-center justify-between">
              <h5>{id ? "Edit" : "Tambah"} Jadwal Supervisi Tahunan</h5>
            </div>
            <div className="py-4 flex items-center gap-5">
              <ScheduleYearlyForm
                onSubmit={(unitId, unitName, year, data) => { upsertData(unitId, unitName, year, data) }}
                data={data}
                dataLoading={dataLoading}
                submitLoading={submitLoading}
                yearsList={yearsList}
              />
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default ScheduleYearlySettingPage