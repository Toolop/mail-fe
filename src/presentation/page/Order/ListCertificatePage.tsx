import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { useLocation, useNavigate } from "react-router-dom";
import { OnSubmitEntities } from "../../../domain/entities/worksheet/OnSubmitEntities";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import { ListCertificatePageMapComponent } from "../../components/Molecule/Mapping/ListCertificatePageMapComponent";

const ListCertificatePage = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const state = location.state.data as OnSubmitEntities;
  const page = location.state.page as string;

  const breadcrumbDataCertificate = [
    { name: page.toLocaleLowerCase(), path: `/${page.toLocaleLowerCase()}` },
    {
      name: state.noOrder,
      path: `/${page.toLocaleLowerCase()}/${state.noOrder}`,
      state: {
        data: state,
        page: page,
      },
    },
    { name: "create", path: "#" },
  ];

  useEffect(() => {
    dispatch(routePageName(page));
  }, []);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataCertificate} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <h5>List Certificate</h5>
          <div className="w-fit">
            {" "}
            <BasicButtonComponent
              onClick={() => {
                navigate(`/order/${state.noOrder}/certificate/create`, {
                  state: {
                    data: state,
                    page: page,
                  },
                });
              }}
            >
              + Tambah Certificate
            </BasicButtonComponent>
          </div>
        </div>

        <div className="flex mt-5 flex-col">
          <ListCertificatePageMapComponent onSubmitId={state.id} />
        </div>
      </div>
    </div>
  );
};

export default ListCertificatePage;
