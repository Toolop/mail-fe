import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../redux/actions/pageActions";
import Breadcrumbs from "../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataDashboard } from "../../data/utils/data/BreadCumbsData";
import { grafanaUrl } from "../../config/constant";

const DashboardPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(routePageName("Dashboard"));
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataDashboard} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <h5> Dashboard</h5>

        <div className="w-full mt-5 flex flex-col md:flex-row gap-5">
          <div className="flex gap-5">
            <div className="w-1/2">
              <iframe
                src={`${grafanaUrl}/user-dashboard?orgId=1&from=1742769692330&to=1742791292330&timezone=browser&showCategory=Stat%20styles&refresh=auto&panelId=1&__feature.dashboardSceneSolo`}
                width="100%"
                height="100%"
              ></iframe>
            </div>
            <div className="w-1/2">
              <iframe
                src={`${grafanaUrl}/user-dashboard?orgId=1&from=1742769306626&to=1742790906626&timezone=browser&refresh=auto&tab=queries&showCategory=Stat%20styles&panelId=2&__feature.dashboardSceneSolo`}
                width="100%"
                height="100%"
              ></iframe>
            </div>
          </div>
          <div className="flex gap-5">
            <div className="w-full">
              <iframe
                src={`${grafanaUrl}/user-dashboard?orgId=1&from=1742622965292&to=1742795765292&timezone=browser&tab=queries&showCategory=Tooltip&refresh=auto&panelId=3&__feature.dashboardSceneSolo`}
                width="100%"
                height="100%"
                frameBorder="0"
              ></iframe>
            </div>
            <div className="w-full">
              <iframe
                src={`${grafanaUrl}/user-dashboard?orgId=1&from=1742777071966&to=1742798671966&timezone=browser&refresh=auto&var-query0=&var-Jasa=AEB-2B&panelId=4&__feature.dashboardSceneSolo`}
                width="100%"
                height="100%"
                frameBorder="0"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
