import { useLocation } from "react-router-dom";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { LogChangeMapping } from "../../components/Molecule/Mapping/LogChangeMapping";

const DetailLogPage = () => {
  const location = useLocation();
  const state = location.state;

  const breadcrumbDataDetailMenu = [
    { name: "worksheet", path: "/worksheet/" },
    { name: state.name, path: `/worksheet/${state.name}` },
    { name: "detail", path: "#" },
  ];
  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataDetailMenu} />
      <div className="w-full h-fit lg:h-full bg-surface dark:bg-darksurface1">
        <div className="py-4 flex items-center justify-center">
          <div className="lg:w-4/6 w-full flex flex-col  sm:p-7 rounded">
            <h5>Log perubahan data </h5>
            <LogChangeMapping
              id={state.id}
              limit={10}
              isPaging={true}
            ></LogChangeMapping>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailLogPage;
