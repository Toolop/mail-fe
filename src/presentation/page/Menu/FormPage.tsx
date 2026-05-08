import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { useLocation, useNavigate } from "react-router-dom";
import { MenuEntities } from "../../../domain/entities/menu/MenuEntities";
import WorksheetFieldForm from "../../components/Molecule/Form/WorksheetFieldForm";
import { WorksheetFieldHooks } from "../../hooks/WorksheetFieldsHooks";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../../redux/actions/pageActions";
import ButtonComponent from "../../components/Atom/Button/LoadingButton";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import { FaCloudUploadAlt, FaDownload, FaEye } from "react-icons/fa";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";
import TemplateFileForm from "../../components/Molecule/Form/FileUploadForm";
import { MenuHooks } from "../../hooks/MenuHooks";
import { downloadFile } from "../../../data/utils/download_utils";
import { WorksheetExcelMapping } from "../../components/Molecule/Mapping/WorksheetExcelMapping";
import { LogChangeMapping } from "../../components/Molecule/Mapping/LogChangeMapping";
import { ModalHooks } from "../../hooks/global/ModalHooks";
import PdfViewComponent from "../../components/Atom/View/PdfViewComponent";
import { baseUrl } from "../../../config/constant";
import { SelectSearchInput } from "../../components/Atom/InputField/selectSearchInput";
import { IoIosInformationCircle, IoMdSettings } from "react-icons/io";
import SettingMenuForm from "../../components/Molecule/Form/SettingsMenuForm";
import { GuideHooks } from "../../hooks/GuideHooks";
import { TableComponent } from "../../components/Atom/Table/tableComponent";

const FormPage = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const state = location.state as MenuEntities;
  const [menuData, setMenuData] = useState<MenuEntities>(state);

  const { addData, loading, dataField, deleteData } = WorksheetFieldHooks(
    state.id
  );
  const { ModalHooksOpen, isModalHooksOpen } = ModalHooks();

  const tabsData = [
    {
      name: "Report",
    },
    {
      name: "Attachment",
    },
  ];

  const [dataTabs, setDataTabs] = useState(tabsData[0].name);

  const [fileType, setFileType] = useState<string[]>([]);

  const { modalState: modalGuideState, setModalAction: setModalGuide } =
    GuideHooks();

  const {
    patchData,
    patchModalTempelate,
    patchModalTempelateOpen,
    loadingMenu,
    setDetailData,
    getDetailData,
    change,
    editData,
    editModal,
    editModalOpen,
  } = MenuHooks(menuData);

  const breadcrumbDataForm = [
    { name: "worksheet", path: "/worksheet/" },
    { name: menuData.name, path: "#" },
  ];

  useEffect(() => {
    dispatch(routePageName("Worksheet"));
    if (menuData.typeMenu.name == "Excel") {
      setFileType(["xlsx"]);
    } else {
      setFileType(["docx", "doc"]);
    }
  }, []);

  useEffect(() => {
    getDetailData(state.id).then((res) => {
      setMenuData(res);
    });
  }, [state.id, change]);

  return (
    <div className="flex flex-col gap-5 w-full h-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataForm} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5  items-center justify-between">
          <div className="w-full flex justify-start items-center">
            <div className="w-fit flex gap-5 flex-wrap items-center justify-start">
              <div className="w-10">
                <img src={menuData.icon} alt="" />
              </div>
              <h5>{menuData.name} - Form management</h5>
            </div>
            <div className="w-fit">
              <BasicButtonComponent
                color="transparent"
                textColor="#89A0C3"
                onClick={() => {
                  setModalGuide();
                }}
              >
                <div className="flex p-1 gap-3 items-center justify-center">
                  <IoIosInformationCircle />
                </div>
              </BasicButtonComponent>
            </div>
          </div>
          <div className="">
            <div className="w-fit">
              <BasicButtonComponent
                onClick={() => {
                  editModal();
                }}
              >
                <div className="flex p-1 gap-3 items-center justify-center">
                  <IoMdSettings />
                </div>
              </BasicButtonComponent>
            </div>
          </div>
        </div>

        <div className="flex mt-5">
          <p className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
            {menuData.typeMenu.name}
          </p>
          <p className="bg-gray-100 text-gray-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300">
            {menuData.ATTRIBUTE3}
          </p>
          {menuData.StatusAvalaible && (
            <p className="bg-green-100 text-green-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-green-700 dark:text-green-300">
              Validation Menu
            </p>
          )}
          {menuData.AcceptanceAvailable && (
            <p className="bg-yellow-100 text-yellow-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-yellow-700 dark:text-yellow-300">
              Acceptance Menu
            </p>
          )}
        </div>

        {menuData?.typeMenu.name == "Excel" ? (
          <div className="flex flex-col lg:flex-row gap-3 mt-3">
            <div className="w-fit">
              <BasicButtonComponent
                onClick={() => {
                  setDetailData(menuData);
                  patchModalTempelate();
                }}
              >
                <div className="flex p-1 gap-3 items-center justify-center">
                  <FaCloudUploadAlt />
                  Upload
                </div>
              </BasicButtonComponent>
            </div>
            <div className="w-fit">
              {menuData?.template && (
                <ButtonComponent
                  loading={loading}
                  onClick={() => {
                    ModalHooksOpen();
                    // downloadFile(
                    //   menuData.template,
                    //   `${menuData.name}_${menuData.ATTRIBUTE3}.xlsx`
                    // );
                  }}
                >
                  <div className="flex  gap-3 items-center justify-center">
                    <FaEye />
                    See template
                  </div>
                </ButtonComponent>
              )}
            </div>

            <div className="w-fit">
              <BasicButtonComponent
                onClick={() => {
                  navigate(`/worksheet/${menuData.name}/certificate`, {
                    state: menuData,
                  });
                }}
              >
                <div className="flex p-1 gap-3 items-center justify-center">
                  Template Certificate
                </div>
              </BasicButtonComponent>
            </div>
          </div>
        ) : (
          <div className="flex gap-3 mt-3">
            <div className="w-fit">
              <BasicButtonComponent
                onClick={() => {
                  setDetailData(state);
                  patchModalTempelate();
                }}
              >
                <div className="flex p-1 gap-3 items-center justify-center">
                  <FaCloudUploadAlt />
                  Upload
                </div>
              </BasicButtonComponent>
            </div>
            <div className="w-fit">
              {menuData?.template && (
                <ButtonComponent
                  loading={loading}
                  onClick={() => {
                    ModalHooksOpen();
                    // downloadFile(
                    //   menuData.template,
                    //   `${menuData.name}_${menuData.ATTRIBUTE3}.docx`
                    // );
                  }}
                >
                  <div className="flex  gap-3 items-center justify-center">
                    <FaEye />
                    See template
                  </div>
                </ButtonComponent>
              )}
            </div>
            <div className="w-fit">
              <BasicButtonComponent
                onClick={() => {
                  navigate(`/worksheet/${menuData.name}/certificate`, {
                    state: menuData,
                  });
                }}
              >
                <div className="flex p-1 gap-3 items-center justify-center">
                  Template Certificate
                </div>
              </BasicButtonComponent>
            </div>
          </div>
        )}

        <div className="w-full mt-5 lg:flex items-start justify-start h-full gap-5  ">
          {menuData.typeMenu.name == "Excel" ? (
            <div className="flex gap-3">
              <div className="flex flex-col gap-5">
                <div>
                  <div className="flex gap-2 items-end justify-start">
                    <h5>Excel Value</h5>
                    <button
                      onClick={() => {
                        navigate(`/worksheet/${menuData.name}/excel-field`, {
                          state: menuData,
                        });
                      }}
                      className="text-primary dark:text-darkprimary text-sm hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <WorksheetExcelMapping
                    id={menuData.id}
                  ></WorksheetExcelMapping>
                </div>
                <div className="flex items-end justify-start">
                  <h5>Additional Field</h5>
                </div>
                <WorksheetFieldForm
                  onSubmit={addData}
                  loading={loading}
                  detailData={state}
                  data={dataField}
                  deleteData={deleteData}
                  disable={true}
                />
              </div>
            </div>
          ) : (
            <div className="w-full">
              {menuData.id && (
                <WorksheetFieldForm
                  onSubmit={addData}
                  loading={loading}
                  detailData={state}
                  data={dataField}
                  deleteData={deleteData}
                  disable={false}
                />
              )}
            </div>
          )}
          <div className="w-full">
            <div className="flex justify-start items-end gap-2">
              <h5>Log Change</h5>
              <button
                onClick={() => {
                  navigate(`/worksheet/${menuData.name}/log`, {
                    state: menuData,
                  });
                }}
                className="text-primary dark:text-darkprimary text-sm hover:underline"
              >
                View All
              </button>
            </div>
            <LogChangeMapping id={menuData.id}></LogChangeMapping>
          </div>
        </div>
      </div>

      <ModalComponent
        isOpen={editModalOpen}
        onClose={editModal}
        title="Menu Settings"
      >
        <SettingMenuForm
          onSubmit={editData}
          loading={loadingMenu}
          data={menuData}
        />
      </ModalComponent>

      <ModalComponent
        isOpen={modalGuideState}
        onClose={setModalGuide}
        title="Sytem Form Guide"
      >
        <div className="text-justify">
          <ol className="list-decimal list-outside pl-6 space-y-4">
            <li>
              <p>
                Nama variable yang berada pada table dibawah ini bersifat
                mandatory dan harus dimasukkan ke dalam template word dan juga
                excel serta tidak perlu ditambahkan ke dalam data header pada
                saat templating di aplikasi.
              </p>
              <br />
              <p>Berikut adalah data variabel yang dapat ditambahkan: </p>
              <TableComponent
                columns={[
                  { header: "Penamaan", accessor: "name" },
                  { header: "Keterangan", accessor: "keterangan" },
                ]}
                datas={[
                  {
                    name: "${{system_document_name}}",
                    keterangan: "Mengambil nama document",
                  },
                  {
                    name: "${{system_inspektor}}",
                    keterangan: "Mengambil nama inspektor",
                  },
                  {
                    name: "${{system_cabang}}",
                    keterangan: "engambil nama cabang",
                  },
                  {
                    name: "${{system_no_order}}",
                    keterangan: "Mengambil data nomor order",
                  },
                  {
                    name: "${{system_customer_name}}",
                    keterangan: "engambil nama customer",
                  },
                  {
                    name: "${{system_location_order}}",
                    keterangan: "Mengambil data lokasi",
                  },
                ]}
                detailData={undefined}
              />
            </li>
            <li>
              <p>
                Pada saat pembuatan skema data, penamaan key tidak boleh sama
                dengan data mandatory
              </p>
            </li>
            <li>
              <p>
                Untuk mengunduh contoh template nonlampiran silahkan{" "}
                <a
                  href="www.google.com"
                  target="_blank"
                  className="text-primary dark:text-darkprimary hover:underline"
                >
                  klik disini
                </a>
              </p>
            </li>
            <li>
              <p>
                Untuk mengunduh contoh template lampiran silahkan
                <a
                  href="www.google.com"
                  className="text-primary dark:text-darkprimary hover:underline"
                  target="_blank"
                >
                  {" "}
                  klik disini
                </a>
              </p>
            </li>
          </ol>
        </div>
      </ModalComponent>

      <ModalComponent
        isOpen={patchModalTempelateOpen}
        onClose={patchModalTempelate}
        title={"Upload Template"}
      >
        <TemplateFileForm
          onSubmit={patchData}
          loading={loadingMenu}
          fileType={fileType}
        ></TemplateFileForm>
      </ModalComponent>

      <ModalComponent
        isOpen={patchModalTempelateOpen}
        onClose={patchModalTempelate}
        title={"Upload Template"}
      >
        <TemplateFileForm
          onSubmit={patchData}
          loading={loadingMenu}
          fileType={fileType}
        ></TemplateFileForm>
      </ModalComponent>

      <ModalComponent
        isOpen={isModalHooksOpen}
        onClose={ModalHooksOpen}
        title={`View Template HPL ${menuData?.name}`}
      >
        <div className="flex flex-col justify-end items-end">
          <div className="flex w-full justify-between items-start mb-5">
            <div className="flex flex-col gap-3">
              <h5 className="">{`${dataTabs} ${menuData?.name}`}</h5>
              <SelectSearchInput
                data={tabsData}
                setData={setDataTabs}
                value={"name"}
                label={"name"}
                name="Tipe Template"
                detailData={tabsData[0].name}
              />
            </div>

            <div className="w-fit ">
              <ButtonComponent
                loading={loading}
                onClick={() => {
                  if (menuData && menuData.typeMenu.name == "Excel") {
                    downloadFile(
                      `${menuData.template}`,
                      `${menuData.name}_${menuData.ATTRIBUTE3}.xlsx`
                    );
                  } else if (menuData) {
                    downloadFile(
                      `${menuData.template}`,
                      `${menuData.name}_${menuData.ATTRIBUTE3}.docx`
                    );
                  }
                }}
              >
                <div className="flex gap-3 items-center justify-center">
                  <FaDownload />
                  {`Download`}
                </div>
              </ButtonComponent>
            </div>
          </div>

          <div className="flex flex-col w-full h-fit gap-3  h-[530px]">
            {dataTabs.toLocaleLowerCase() === "ATTACHMENT".toLowerCase() ? (
              <div className="w-full flex flex-col gap-3 h-[500px]">
                <PdfViewComponent
                  data={`${baseUrl}/${menuData?.attachmentPDF}`}
                />
              </div>
            ) : (
              <div className="w-full flex flex-col gap-3 h-[500px]">
                <PdfViewComponent
                  data={`${baseUrl}/${menuData?.templatePDF}`}
                />
              </div>
            )}
          </div>
        </div>
      </ModalComponent>
    </div>
  );
};
export default FormPage;
