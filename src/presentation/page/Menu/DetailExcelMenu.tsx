import { useLocation } from "react-router-dom";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { WorksheetExcelMapping } from "../../components/Molecule/Mapping/WorksheetExcelMapping";

const DetailExcelMenuPage = () => {
  const location = useLocation();
  const state = location.state;

  const breadcrumbDataDetailMenu = [
    { name: "worksheet", path: "/worksheet/" },
    { name: state.name, path: `/worksheet/${state.name}` },
    { name: "excel field", path: "#" },
  ];
  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataDetailMenu} />
      <div className="w-full h-fit lg:h-full bg-surface dark:bg-darksurface1">
        <div className="py-4 flex items-center justify-center">
          <div className="lg:w-4/6 w-full flex flex-col  sm:p-7 rounded">
            <h5>Excel Maping Data </h5>
            <WorksheetExcelMapping id={state.id}></WorksheetExcelMapping>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailExcelMenuPage;
