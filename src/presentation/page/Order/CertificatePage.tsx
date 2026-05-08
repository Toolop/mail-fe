import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { useLocation } from "react-router-dom";
import { CertificateSkemaHooks } from "../../hooks/CertificateSkemaHooks";
import { OnSubmitEntities } from "../../../domain/entities/worksheet/OnSubmitEntities";
import CertificateForm from "../../components/Molecule/Form/CertificateForm";
import { UserHooks } from "../../hooks/UserHooks";
import { EcertificateHooks } from "../../hooks/Ecertificate/EcertificateHooks";
import LoadingTruckComponent from "../../components/Atom/NullData/LoadingTruckComponent";
import { SelectSearchInput } from "../../components/Atom/InputField/selectSearchInput";
import NoDataCloudComponent from "../../components/Atom/NullData/NoDataCloud";
import { FiEye } from "react-icons/fi";
import ButtonComponent from "../../components/Atom/Button/LoadingButton";
import PdfViewComponent from "../../components/Atom/View/PdfViewComponent";
import { ModalHooks } from "../../hooks/global/ModalHooks";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";

const CertificatePage = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const state = location.state.data as OnSubmitEntities;
  const page = location.state.page as string;

  const { dataCertificateSkema, loadingDataCertificateSkema } =
    CertificateSkemaHooks(0, state.menuId);

  const { detailData, getDetailData } = UserHooks();

  const [skema, setSkema] = useState(dataCertificateSkema[0]);

  const { isModalHooksOpen, ModalHooksOpen } = ModalHooks();

  const breadcrumbDataCertificate = [
    { name: page.toLocaleLowerCase(), path: `/${page.toLocaleLowerCase()}` },
    {
      name: state.noOrder,
      path: `/order/${state.noOrder}`,
      state: {
        data: state,
        page: page,
      },
    },
    {
      name: "certificate",
      path: `/${page.toLocaleLowerCase()}/${state.noOrder}/certificate`,
      state: {
        data: state,
        page: page,
      },
    },
    { name: "create", path: "#" },
  ];

  const dataWorkflowType = [
    {
      value: 1,
      label: "Normal",
    },
    {
      value: 2,
      label: "Special",
    },
  ];

  const [workflowType, setWorfklowType] = useState(dataWorkflowType[0].value);

  const {
    postCertificate,
    loadingEcertificate,
    postCertificateSpecialWorkflow,
  } = EcertificateHooks("");

  useEffect(() => {
    dispatch(routePageName(page));
    getDetailData();
    if (dataCertificateSkema.length == 1) {
      setSkema(dataCertificateSkema[0]);
    }
  }, [skema, dataCertificateSkema]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl">
      <Breadcrumbs paths={breadcrumbDataCertificate} />
      <div className="w-full h-fit p-5   flex items-center justify-center">
        <div className="w-full max-w-[700px] border p-5 rounded bg-surface dark:bg-darksurface1">
          <div className=" w-full flex items-center justify-between ">
            <h5 className="text-nowrap">E-Certificate</h5>
            {skema && dataCertificateSkema.length == 1 && (
              <div className="w-fit">
                <ButtonComponent
                  loading={false}
                  onClick={() => {
                    ModalHooksOpen();
                  }}
                >
                  <FiEye />
                </ButtonComponent>
              </div>
            )}
          </div>
          <div className="flex gap-5 mt-4">
            {loadingDataCertificateSkema ? (
              <div className="w-full h-full flex justify-center items-center">
                <LoadingTruckComponent />
              </div>
            ) : (
              <div className="w-full flex flex-col gap-5">
                {dataCertificateSkema.length == 1 ? (
                  ""
                ) : (
                  <div className="flex w-full h-fit gap-5 items-end">
                    <div className="w-full h-fit">
                      <SelectSearchInput
                        data={dataCertificateSkema}
                        setData={setSkema}
                        value={"name"}
                        label={"name"}
                        name="Certificate"
                        loading={loadingDataCertificateSkema}
                        isAllData={true}
                        title="Pilih Template Certificate"
                      />
                    </div>
                    {skema && (
                      <div className="w-fit mb-2">
                        <ButtonComponent
                          loading={false}
                          onClick={() => {
                            ModalHooksOpen();
                          }}
                        >
                          <FiEye />
                        </ButtonComponent>
                      </div>
                    )}
                  </div>
                )}
                {skema && detailData && (
                  <SelectSearchInput
                    data={dataWorkflowType}
                    detailData={workflowType}
                    setData={setWorfklowType}
                    value="value"
                    label="label"
                    title="Jenis Workflow"
                  />
                )}

                {!skema || !detailData ? (
                  <NoDataCloudComponent title="Data Certificate Template kosong silahkan masukkan terlebih dahulu" />
                ) : (
                  skema &&
                  detailData && (
                    <CertificateForm
                      onSubmit={
                        workflowType !== 2
                          ? postCertificate
                          : postCertificateSpecialWorkflow
                      }
                      loading={loadingEcertificate}
                      data={skema}
                      dataState={state}
                      drafter={detailData?.email}
                      workflowType={workflowType}
                    ></CertificateForm>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {skema && detailData && (
        <ModalComponent
          isOpen={isModalHooksOpen}
          onClose={ModalHooksOpen}
          title={`Certificate ${skema.name}`}
          size="max-w-4xl"
        >
          <div className="flex w-full flex-col lg:flex-row mb-5 justify-between gap-10 ">
            <div className="flex flex-col w-full">
              <div className="w-full">
                <p>Bahasa Indonesia</p>
              </div>
              <div className="w-full h-[400px]">
                <PdfViewComponent data={skema.id_pdf} />
              </div>
            </div>

            <div className="flex flex-col w-full">
              <div className="w-full">
                <p>Bahasa Inggris</p>
              </div>
              <div className="w-full h-[400px]">
                <PdfViewComponent data={skema.en_pdf} />
              </div>
            </div>
          </div>
        </ModalComponent>
      )}
    </div>
  );
};

export default CertificatePage;
