import Breadcrumbs from "../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbNotFound } from "../../data/utils/data/BreadCumbsData";
import NotFoundComponent from "../components/Atom/NullData/NotFoundComponent";

const DashboardPage = () => {
  return (
    <div className="flex flex-col gap-5 w-full">
      <Breadcrumbs paths={breadcrumbNotFound} />
      <div className="w-full h-fit lg:h-full p-10  bg-surface dark:bg-darksurface1">
        <NotFoundComponent />
      </div>
    </div>
  );
};

export default DashboardPage;
