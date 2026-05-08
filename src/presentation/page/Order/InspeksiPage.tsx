/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { useLocation } from "react-router-dom";
import { MenuHooks } from "../../hooks/MenuHooks";
import { DataInspectionComponent } from "./DataInspectionPage";
import { MenuEntities } from "../../../domain/entities/menu/MenuEntities";
import LoadingTruckComponent from "../../components/Atom/NullData/LoadingTruckComponent";

const InspeksiPage = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const [showDD, setDD] = useState(true);

  const state = location.state.data;
  const page = location.state.page as string;

  const { data, loadingMenu } = MenuHooks(undefined, 0, state.jasa);

  const [menu, setMenu] = useState<MenuEntities>();

  const [pageState, setPageState] = useState("");
  const menuIdParam = localStorage.getItem(`selectedOption${state.noOrder}`);

  const breadcrumbDataInspeksi = [
    {
      name: page.toLocaleLowerCase(),
      path: `/${page.toLocaleLowerCase()}`,
    },
    { name: state.noOrder, path: "#" },
  ];

  const handleSelectionChange = (menu: MenuEntities) => {
    setMenu(menu);
    localStorage.setItem(`selectedOption${state.noOrder}`, menu.id.toString());
  };

  useEffect(() => {
    dispatch(routePageName(page));

    if (menuIdParam) {
      menuIdParam &&
        data.map((item: MenuEntities) => {
          if (item.id == parseInt(menuIdParam)) {
            setPageState(item.name);
            setMenu(item);
          }
        });
    } else if (data[0]) {
      setPageState(data[0].name);
      setMenu(data[0]);
    }
  }, [data]);

  if (loadingMenu) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="w-1/2 animate-pulse">
          <LoadingTruckComponent />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataInspeksi} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>Hasil Inspeksi Order {state.noOrder}</h5>
          <div className="w-100"></div>
        </div>
        <div className="flex mt-5">
          {data && data.length != 0 ? (
            <div className="flex flex-wrap lg:flex-nowrap w-full gap-4 ">
              <div className="flex flex-col items-center justify-start w-full lg:w-1/6">
                <button
                  className={`rounded-t-md border-gray-400 border w-full px-2 py-3 ${
                    showDD ? "" : "rounded-b-md"
                  }`}
                  onClick={() => {
                    setDD(!showDD);
                  }}
                >
                  <p className="w-fit text-sm m-0"> Verification Form</p>
                </button>
                {showDD ? (
                  <div className="flex flex-col h-fit w-full rounded-b-md">
                    {data &&
                      data.map((value: MenuEntities, key) => (
                        <button
                          key={key}
                          className={`items-start justify-start gap-2 flex border border-gray-400 border-t-0 w-full p-3  ${
                            pageState == value.name ? "bg-blue-400" : ""
                          }`}
                          onClick={() => {
                            setPageState(value.name);
                            setMenu(value);
                            handleSelectionChange(value);
                          }}
                        >
                          <img src={value.icon} className="max-w-[20px]" />

                          <p className="text-sm text-left">{value.name}</p>
                        </button>
                      ))}
                  </div>
                ) : (
                  <></>
                )}
              </div>

              <div className="w-full lg:w-5/6 ">
                {menu && (
                  <DataInspectionComponent
                    noOrder={state.noOrder}
                    menu={menu}
                    pageName={page}
                  />
                )}
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default InspeksiPage;
