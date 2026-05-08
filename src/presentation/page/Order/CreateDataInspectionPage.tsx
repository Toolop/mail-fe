import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { useLocation } from "react-router-dom";
import { MenuEntities } from "../../../domain/entities/menu/MenuEntities";
import IconRenderer from "../../components/Atom/Icon/IconComponent";
import ExcelForm from "../../components/Molecule/Form/ExcelForm";
import InspectionForm from "../../components/Molecule/Form/InspectionForm";
import { InspectionHooks } from "../../hooks/InspectionHooks";
import { OnSubmitEntities } from "../../../domain/entities/worksheet/OnSubmitEntities";
import ButtonComponent from "../../components/Atom/Button/LoadingButton";
import {
  downloadFile,
  downloadFileWithoutEndpoint,
} from "../../../data/utils/download_utils";
import { baseUrl } from "../../../config/constant";
import { InspectionFormProps } from "../../../domain/entities/order/InspectionEntities";

const tabsData = [
  {
    label: "Excel",
    icon: "FaFileExcel",
    content:
      "Ut irure mollit nulla eiusmod excepteur laboris elit sit anim magna tempor excepteur labore nulla.",
  },
  {
    label: "Form",
    icon: "FaElementor",
    content:
      "Fugiat dolor et quis in incididunt aute. Ullamco voluptate consectetur dolor officia sunt est dolor sint.",
  },
];

const InspectionFormContainer: React.FC<InspectionFormProps> = ({
  onCreate,
  onUpdate,
  loading,
  noOrder,
  menuId,
  state = null,
}) => {
  return (
    <div className="lg:w-1/2 w-full flex flex-col gap-5 md:border-2 md:p-7 md:rounded">
      <h5>Masukkan data Form</h5>
      <InspectionForm
        onCreate={onCreate}
        onUpdate={onUpdate}
        loading={loading}
        noOrder={noOrder}
        menuId={menuId}
        state={state}
      />
    </div>
  );
};

const CreateDataInspectionPage = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const state = location.state;
  const stateMenu = state.menu as MenuEntities;
  const stateData = state.data as OnSubmitEntities;
  const page = state.page as string;

  const breadcrumbDataCertificate = [
    { name: "order", path: `/${"order"}` },
    {
      name: state.noOrder,
      path: `/${page.toLocaleLowerCase()}/${state.noOrder}`,
      state: {
        data: state,
        page: page,
      },
    },
    { name: state.data ? "edit" : "create", path: "#" },
  ];

  const {
    addExcelInspection,
    loadingInspection,
    editExcelInspection,
    addInspection,
    editInspection,
  } = InspectionHooks(state.noOrder, stateMenu.id);

  useEffect(() => {
    dispatch(routePageName(page));
  }, []);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl">
      <Breadcrumbs paths={breadcrumbDataCertificate} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-between">
          <div className=" w-full flex gap-5 flex-wrap  items-center justify-start">
            <div className="w-10">
              <img src={stateMenu.icon} alt="" />
            </div>
            <h5>
              {!state.data
                ? "Input Data " + stateMenu.name
                : "Edit Data " + state.data.documentName}{" "}
            </h5>
          </div>
          <div className="w-100"></div>
        </div>{" "}
        <div className="flex gap-5 w-full justify-center items-center">
          {stateMenu.typeMenu.name == "Excel" ? (
            <div className="border-b border-gray-200 dark:border-gray-700 w-full">
              <div className="flex flex-wrap -mb-px text-sm font-medium text-center text-gray-500 dark:text-gray-400 gap-2">
                {/* Loop through tab data and render button for each. */}
                {tabsData.map((tab, idx) => {
                  return (
                    <button
                      key={idx}
                      className={`inline-flex items-center justify-center gap-2 py-2 px-1 border-b-2 rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300 group transition-colors duration-300 ${
                        idx === activeTabIndex
                          ? "primary text-primary border-primary"
                          : "border-transparent hover:border-gray-200"
                      }`}
                      // Change the active tab on click.
                      onClick={() => setActiveTabIndex(idx)}
                    >
                      <IconRenderer iconSet="fa" iconName={tab.icon} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              {/* Show active tab content. */}
              <div className="py-4 flex items-center justify-center gap-5">
                {activeTabIndex === 0 && (
                  <div className="lg:w-1/2 w-full flex flex-col gap-5 sm:border-2 sm:p-7 rounded">
                    <h5>Masukkan data Excel </h5>
                    {stateMenu.template && (
                      <ButtonComponent
                        loading={false}
                        onClick={() => {
                          downloadFile(
                            `${stateMenu.template}`,
                            `${stateMenu.name}_${stateMenu.ATTRIBUTE3}.xlsx`
                          );
                        }}
                      >
                        Download Template
                      </ButtonComponent>
                    )}
                    {stateData?.file && (
                      <ButtonComponent
                        loading={false}
                        onClick={() => {
                          downloadFileWithoutEndpoint(
                            `${baseUrl}/${stateData.file}`,
                            `${stateData.documentName}.xlsx`
                          );
                        }}
                      >
                        Download Excel Hasil Upload
                      </ButtonComponent>
                    )}
                    {!state.data ? (
                      <div className="flex">
                        <ExcelForm
                          onSubmit={addExcelInspection}
                          loading={loadingInspection}
                          fileType={["XLSX", "XLS"]}
                        />
                      </div>
                    ) : (
                      <ExcelForm
                        onSubmit={editExcelInspection}
                        loading={loadingInspection}
                        fileType={["XLSX", "XLS"]}
                        id={stateData.id}
                      />
                    )}
                  </div>
                )}
                {activeTabIndex === 1 && (
                  <InspectionFormContainer
                    onCreate={addInspection}
                    onUpdate={editInspection}
                    loading={loadingInspection}
                    noOrder={state.noOrder}
                    menuId={stateMenu.id}
                    state={stateData}
                  />
                )}
              </div>
            </div>
          ) : (
            <InspectionFormContainer
              onCreate={addInspection}
              onUpdate={editInspection}
              loading={loadingInspection}
              noOrder={state.noOrder}
              menuId={stateMenu.id}
              state={stateData}
            />
          )}
          {/* {loadingDataCertificateSkema ? (
            <div className="w-full h-full flex justify-center items-center">
              <LoadingTruckComponent />
            </div>
          ) : (
            dataCertificateSkema[0] &&
            detailData && (
              <CertificateForm
                onSubmit={postCertificate}
                loading={loadingEcertificate}
                data={dataCertificateSkema[0]}
                dataState={state}
                drafter={detailData?.email}
              ></CertificateForm>
            )
          )} */}
        </div>
      </div>
    </div>
  );
};

export default CreateDataInspectionPage;
