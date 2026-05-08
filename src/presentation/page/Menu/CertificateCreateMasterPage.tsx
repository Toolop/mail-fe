import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { MenuEntities } from "../../../domain/entities/menu/MenuEntities";
import { useEffect, useState } from "react";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import TextInputFieldComponent from "../../components/Atom/InputField/TextInput";
import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../components/Atom/Button/LoadingButton";
import { EcertificateHooks } from "../../hooks/Ecertificate/EcertificateHooks";
import {
  ECertificateEntities,
  ECertificateTemplateQueryEntities,
} from "../../../domain/entities/order/EcertificateEntities";
import PdfViewComponent from "../../components/Atom/View/PdfViewComponent";
import { UserHooks } from "../../hooks/UserHooks";
import EcertificateMappingForm from "../../components/Molecule/Form/EcertificateMappingForm";
import { WorksheetFieldHooks } from "../../hooks/WorksheetFieldsHooks";
import { CertificateSkemaHooks } from "../../hooks/CertificateSkemaHooks";
import { SelectSearchInput } from "../../components/Atom/InputField/selectSearchInput";

const CertificateCreateMasterPage = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const state = location.state as MenuEntities;
  const [dataSkema, setSkema] = useState<ECertificateEntities>();
  const [submitData, setSubmitData] =
    useState<ECertificateTemplateQueryEntities>();
  const { handleSubmit, control } =
    useForm<ECertificateTemplateQueryEntities>();
  const {
    dataEcertificate,
    loadingEcertificate,
    fetchSkemaData,
    dataSkemaDetail,
  } = EcertificateHooks(state.jasa.SEGMENT8);
  const { addDataCertificateSkema } = CertificateSkemaHooks(0, undefined);

  const breadcrumbDataFormCertificate = [
    { name: "worksheet", path: "/worksheet/" },
    { name: state.name, path: `/worksheet/${state.name}`, state: state },
    { name: "certificate", path: `/worksheet/${state.name}/certificate` },
    { name: "create", path: "#" },
  ];

  const { detailData, getDetailData } = UserHooks();
  const { dataField } = WorksheetFieldHooks(state.id, "", "Excel");

  useEffect(() => {
    dispatch(routePageName("Worksheet"));
    getDetailData();
  }, [dataSkema, dataSkemaDetail, submitData]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const findSkema: SubmitHandler<ECertificateTemplateQueryEntities> = (
    data: ECertificateTemplateQueryEntities
  ) => {
    data.kode_subportofolio = dataSkema?.kode_subportofolio;
    data.id_skema_data = dataSkema?.id;
    data.kode_jasa = dataSkema?.kode_jasa;
    data.kode_portofolio = dataSkema?.kode_portofolio;
    data.drafter_email = detailData?.email;
    data.skema_data = dataSkema?.skema_data;
    if (dataSkema?.link_file_en && dataSkema?.link_file_id) {
      data.lang = "id&en";
    } else if (!dataSkema?.link_file_en) {
      data.lang = "id";
    } else if (!dataSkema?.link_file_id) {
      data.lang = "en";
    }
    data.lang;
    data.link_file_en = dataSkema?.link_file_en;
    data.link_file_id = dataSkema?.link_file_id;
    fetchSkemaData(data);
    setSubmitData(data);
  };

  return (
    <div className="flex flex-col gap-5 w-full h-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataFormCertificate} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap  items-center justify-start">
          <div className="w-10">
            <img src={state.icon} alt="" />
          </div>
          <h5>{state.name} - Certificate Template</h5>
        </div>

        <div className="flex mt-5">
          <p className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
            {state.typeMenu.name}
          </p>
          <p className="bg-gray-100 text-gray-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300">
            {state.ATTRIBUTE3}
          </p>
        </div>

        <div className="flex mt-5 flex-col">
          <div className="flex flex-col p-5 border mt-2 w-full h-full gap-3">
            <div className="flex justify-start items-center h-fit mb-5">
              <div className="mr-5">
                <p className="text-nowrap">Pilih Skema Data : </p>
              </div>
              <div className="flex w-[2px] "></div>
              <div className="w-full h-[40px]">
                {dataEcertificate && (
                  <SelectSearchInput
                    data={dataEcertificate}
                    setData={setSkema}
                    value={"skema_data"}
                    label={"skema_data"}
                    isAllData={true}
                    name="Skema"
                    loading={loadingEcertificate}
                    detailData={0}
                    heightfull={false}
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col lg:flex-row mb-5 justify-between gap-10">
              <div className="flex flex-col w-full">
                <div className="w-full">
                  <p>Bahasa Indonesia</p>
                </div>
                <div className="w-full h-[400px]">
                  <PdfViewComponent data={dataSkema?.link_file_id} />
                </div>
              </div>

              <div className="flex flex-col w-full">
                <div className="w-full">
                  <p>Bahasa Inggris</p>
                </div>
                <div className="w-full h-[400px]">
                  <PdfViewComponent data={dataSkema?.link_file_en} />
                </div>
              </div>
            </div>
            <form
              className="flex flex-col gap-5 "
              onSubmit={handleSubmit(findSkema)}
            >
              <h5>User</h5>
              <div className="flex flex-col gap-5">
                <TextInputFieldComponent
                  type="text"
                  name="reviewer_email"
                  control={control}
                  label="Nama Reviewer"
                  placeholder="Masukkan Nama Reviewer"
                  rules={{ required: "Nama wajib" }} // Add validation rule
                />
                <TextInputFieldComponent
                  type="text"
                  name="approver_email"
                  control={control}
                  label="Nama Approver"
                  placeholder="Masukkan Nama Approver"
                  rules={{ required: "Nama wajib" }} // Add validation rule
                />
                <div className=" w-full">
                  <ButtonComponent
                    onClick={() => {
                      addDataCertificateSkema;
                    }}
                    loading={loadingEcertificate}
                  >
                    Cari Data
                  </ButtonComponent>
                </div>
              </div>
            </form>
            <div className="w-full mt-10">
              {dataSkemaDetail && (
                <EcertificateMappingForm
                  data={dataSkemaDetail}
                  loading={loadingEcertificate}
                  dataField={dataField}
                  onSubmit={addDataCertificateSkema}
                  dataState={submitData}
                  menuId={state.id}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CertificateCreateMasterPage;
