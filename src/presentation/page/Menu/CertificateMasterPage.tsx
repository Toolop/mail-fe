import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { MenuEntities } from "../../../domain/entities/menu/MenuEntities";
import { useEffect } from "react";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import { CertificateMasterPageMappingComponent } from "../../components/Molecule/Mapping/CertificateMasterPageMappingComponent";
import { MenuHeaderMolecule } from "../../components/Molecule/HeaderPage/MenuHeaderMolecule";

const CertificateMasterPage = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const state = location.state as MenuEntities;

  const breadcrumbDataFormCertificate = [
    { name: "worksheet", path: "/worksheet/" },
    { name: state.name, path: `/worksheet/${state.name}` },
    { name: "certificate", path: "#" },
  ];

  useEffect(() => {
    dispatch(routePageName("Worksheet"));
  }, []);

  return (
    <div className="flex flex-col gap-5 w-full h-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataFormCertificate} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className="flex flex-wrap md:flex-nowrap gap-5 md:gap-0 ">
          <MenuHeaderMolecule data={state} />

          <div className="w-full flex justify-end items-end">
            <div className="w-fit ">
              <BasicButtonComponent
                onClick={() => {
                  navigate(`/worksheet/${state.name}/certificate/create`, {
                    state: state,
                  });
                }}
              >
                + Tambah Template
              </BasicButtonComponent>
            </div>
          </div>
        </div>

        <div className="flex mt-5 flex-col">
          <CertificateMasterPageMappingComponent menuId={state.id} />
        </div>
      </div>
    </div>
  );
};

export default CertificateMasterPage;
