import { InspectionHooks } from "../../hooks/InspectionHooks";
import { useEffect, useState } from "react";
import { WorksheetFieldHooks } from "../../hooks/WorksheetFieldsHooks";
import NullDataComponent from "../../components/Atom/NullData/NullDataComponent";
import PaginationComponent from "../../components/Atom/Pagination/PaginationComponent";
import { MenuEntities } from "../../../domain/entities/menu/MenuEntities";
import { TextFilterComponent } from "../../components/Atom/Filter/TextFilterComponent";
import { FieldValuesEntities } from "../../../domain/entities/worksheet/FieldValuesEntities";
import BasicButtonComponent from "../../components/Atom/Button/BasicButton";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { FiDownload, FiEye } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
  downloadFileReport,
  openFile,
} from "../../../data/utils/download_utils";
import { baseUrl } from "../../../config/constant";
import StandardForm from "../../components/Molecule/Form/StandardForm";
import { BiDetail } from "react-icons/bi";
import ModalComponent from "../../components/Atom/Modal/ModalComponent";
import ModalDeleteComponent from "../../components/Atom/Modal/ModalDeleteComponent";
import ActionDropdownComponent from "../../components/Atom/Accordion/actionButton";

interface DataInspectionProps {
  menu: MenuEntities;
  noOrder: string;
  pageName: string;
}

export const DataInspectionComponent: React.FC<DataInspectionProps> = ({
  menu,
  noOrder,
  pageName,
}) => {
  const {
    dataInspection,
    paging,
    setNoOrder,
    setMenuId,
    setPage,
    setSearch,
    loadingInspection,
    generateReport,
    deleteInspection,
    deleteModalOpen,
    setDetailDataInspection,
    detailDataInspection,
    deleteModal,
  } = InspectionHooks(noOrder, menu.id);

  const { dataField } = WorksheetFieldHooks(menu.id, "");
  const navigate = useNavigate();

  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const currentPage = paging?.pageNow;

  const [isModalOpen, setIsModalOpen] = useState(false);

  const detailModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  useEffect(() => {
    setNoOrder(noOrder);
    setMenuId(menu.id);
  }, [dataInspection, noOrder, menu.id, dataField, setNoOrder, setMenuId]);

  return (
    <div className=" w-full h-full border border-gray-400 rounded-lg p-5">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <h6 className="font-semibold">{menu.name}</h6>
        <div className="flex gap-2 flex-col md:flex-row">
          <div className="w-fit">
            <TextFilterComponent
              setSearch={setSearch}
              placeholder="Search Data"
            />
          </div>
          <div className="w-100">
            <BasicButtonComponent
              onClick={() => {
                navigate(`create`, {
                  state: {
                    menu: menu,
                    noOrder: noOrder,
                    page: pageName,
                  },
                });
              }}
            >
              + Tambah Data
            </BasicButtonComponent>
          </div>
        </div>
      </div>

      <div className="w-full overflow-auto mt-5">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 overflow-x-auto">
          <thead className="text-xs text-text-light dark:text-text-dark uppercase bg-gray-50 dark:bg-darkbg">
            <tr>
              <th className="px-6 py-4 text-xs min-w-[100px] ">
                Document Name
              </th>
              {dataField && (
                <th className="px-6 align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold left">
                  Inspector
                </th>
              )}
              {dataField && menu.AcceptanceAvailable && (
                <th className="px-6 align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-center">
                  Acceptance
                </th>
              )}
              {dataField && menu.StatusAvalaible && (
                <th className="px-6  align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-left">
                  Status
                </th>
              )}
              {dataField && (
                <th className="px-6  align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-left">
                  Cetak E-Certificate
                </th>
              )}
              {dataField && (
                <th className="px-6 align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-left">
                  Cetak Laporan
                </th>
              )}
              {dataField && (
                <th className="px-6 align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-left">
                  Attachment
                </th>
              )}
              {dataField && (
                <th className="px-6 align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-center">
                  Action
                </th>
              )}
            </tr>
          </thead>

          {loadingInspection ? (
            <tbody>
              {Array.from({ length: 8 }).map((_, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="bg-surface dark:bg-darksurface1 border-b animate-pulse"
                ></tr>
              ))}
            </tbody>
          ) : dataInspection.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={8}>
                  <NullDataComponent />
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody className="text-text-light dark:text-text-dark ">
              {dataInspection &&
                dataInspection.map((row, rowIndex: number) => (
                  <tr
                    key={rowIndex}
                    className="bg-surface dark:bg-darksurface1 border-b hover:bg-gray-50 dark:hover:bg-darksurface2"
                  >
                    <td className="px-6 py-4 min-w-[100px] text-nowrap">
                      {row.documentName}
                    </td>
                    {
                      <td className="px-6 py-4 min-w-10">
                        <p>{row.User.name}</p>
                      </td>
                    }
                    {menu.AcceptanceAvailable && (
                      <td className="px-6 py-4 w-full text-center">
                        <div className="px-6 py-4 ">
                          {row.isStandard == null ? (
                            <StandardForm
                              id={row.id}
                              generateReport={generateReport}
                              loading={loadingInspection}
                            />
                          ) : row.isStandard == true ? (
                            <span
                              className={`inline-flex items-center rounded-md px-2 py-1 text-nowrap`}
                              style={{
                                backgroundColor: "#57AB89",
                                color: "#ffffff",
                              }}
                            >
                              Accepted
                            </span>
                          ) : (
                            <span
                              className={`inline-flex items-center rounded-md px-2 py-1 text-nowrap`}
                              style={{
                                backgroundColor: "#ff0000",
                                color: "#ffffff",
                              }}
                            >
                              Not Accepted
                            </span>
                          )}
                        </div>
                      </td>
                    )}
                    {menu.StatusAvalaible && (
                      <td className="px-6 py-4 min-w-10">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-1 text-nowrap`}
                          style={{
                            backgroundColor: row.Status.color,
                            color: row.Status?.textColor || "#ffffff",
                          }}
                        >
                          {row.Status.name}
                        </span>
                      </td>
                    )}
                    {
                      <td className="px-6 py-4 min-w-10">
                        <div className="px-6 py-4 w-fit">
                          {row.isStandard == true ? (
                            <BasicButtonComponent
                              onClick={() => {
                                navigate(`certificate`, {
                                  state: {
                                    data: row,
                                    page: pageName,
                                  },
                                });
                              }}
                            >
                              <FaMagnifyingGlass />
                            </BasicButtonComponent>
                          ) : (
                            <span
                              className={`inline-flex items-center rounded-md px-3 py-1 text-nowrap`}
                              style={{
                                backgroundColor: "#ff0000",
                                color: "#ffffff",
                              }}
                            >
                              x
                            </span>
                          )}
                        </div>
                      </td>
                    }
                    {
                      <td className="px-6 py-4 w-[10px]">
                        <div className="px-6 py-4 w-fit">
                          {row.isStandard != null ? (
                            <div className="flex gap-3">
                              <button
                                className="m-auto bg-primary text-white p-2 rounded font-bold flex items-center justify-center"
                                onClick={() => {
                                  downloadFileReport(
                                    row.Report[0].file,
                                    row.Report[0].file
                                  );
                                }}
                              >
                                <FiDownload />
                              </button>
                              <button
                                className="m-auto bg-green-500 text-white p-2 rounded font-bold flex items-center justify-center"
                                onClick={() => {
                                  openFile(row.Report[0].file);
                                }}
                              >
                                <FiEye />
                              </button>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                      </td>
                    }
                    {
                      <td className="px-6 py-4 w-[10px]">
                        <div className="px-6 py-4 w-fit">
                          {row.Attachment && row.isStandard != null ? (
                            <div className="flex gap-3">
                              <button
                                className="m-auto bg-primary text-white p-2 rounded font-bold flex items-center justify-center"
                                onClick={() => {
                                  downloadFileReport(
                                    row.Attachment[0].file,
                                    row.Attachment[0].file
                                  );
                                }}
                              >
                                <FiDownload />
                              </button>
                              <button
                                className="m-auto bg-green-500 text-white p-2 rounded font-bold flex items-center justify-center"
                                onClick={() => {
                                  openFile(row.Attachment[0].filePDF);
                                }}
                              >
                                <FiEye />
                              </button>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                      </td>
                    }
                    <td className="px-6 py-4 min-w-[100px] text-nowrap">
                      <div className="w-fit flex gap-1">
                        <BasicButtonComponent
                          onClick={() => {
                            detailModal();
                            setDetailDataInspection(row);
                          }}
                        >
                          <BiDetail />
                        </BasicButtonComponent>
                        {row.preview && (
                          <button
                            className="m-auto bg-green-500 text-white p-2 rounded font-bold flex items-center justify-center"
                            onClick={() => {
                              if (row.preview) {
                                openFile(row.preview);
                              }
                            }}
                          >
                            <FiEye />
                          </button>
                        )}
                        <div className="w-fit">
                          <ActionDropdownComponent
                            onEdit={() => {
                              navigate(`edit`, {
                                state: {
                                  noOrder: noOrder,
                                  menu: menu,
                                  data: row,
                                  page: pageName,
                                  isUpdate: true,
                                },
                              });
                            }}
                            onDelete={() => {
                              setDetailDataInspection(row);
                              deleteModal();
                            }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          )}
        </table>
      </div>
      <PaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      <ModalComponent
        isOpen={isModalOpen}
        onClose={detailModal}
        title={"Detail Data"}
      >
        <div className="flex max-h-[500px] flex-col gap-2 overflow-auto">
          <div className="flex gap-5 ">
            <div className="flex justify-between items-center w-1/2 max-w-[200px]">
              <div className="font-medium ">
                {" "}
                <p>Document Name</p>
              </div>
              <div className="">
                <p>:</p>
              </div>
            </div>
            <div className="font-medium">
              <p> {detailDataInspection?.documentName}</p>
            </div>
          </div>
          <div className="flex gap-5 ">
            <div className="flex justify-between items-center w-1/2 max-w-[200px]">
              <div className="font-medium">
                <p>Status Acceptance</p>
              </div>
              <div className="">
                <p>:</p>
              </div>
            </div>
            <div className="">
              {detailDataInspection?.isStandard == null ? (
                <StandardForm
                  id={detailDataInspection?.id}
                  generateReport={generateReport}
                  loading={loadingInspection}
                />
              ) : detailDataInspection?.isStandard == true ? (
                <span
                  className={`inline-flex items-center rounded-md px-2 py-1 text-nowrap`}
                  style={{
                    backgroundColor: "#57AB89",
                    color: "#ffffff",
                  }}
                >
                  <p> Accepted</p>
                </span>
              ) : (
                <span
                  className={`inline-flex items-center rounded-md px-2 py-1 text-nowrap`}
                  style={{
                    backgroundColor: "#ff0000",
                    color: "#ffffff",
                  }}
                >
                  <p>Not Accepted</p>
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-5 ">
            <div className="flex justify-between items-center w-1/2 max-w-[200px]">
              <div className="font-medium">
                <p>Document Name</p>
              </div>
              <div className="">
                <p>:</p>
              </div>
            </div>
            <div className="font-medium">
              <p>{detailDataInspection?.documentName}</p>
            </div>
          </div>
          {dataField &&
            dataField.map((result) => {
              let isNotNull: boolean = true;
              const res = detailDataInspection?.FieldValues?.map(
                (column: FieldValuesEntities) => {
                  if (result.id == column.fieldId && column.value) {
                    isNotNull = false;
                    if (result.TypeField.isImage) {
                      return (
                        <div className=" min-w-[100px]">
                          {column.value && (
                            <div className="flex gap-5">
                              <div className="flex justify-between items-center w-1/2 max-w-[200px]">
                                <div className="font-medium">
                                  <p> {result.column}</p>
                                </div>
                                <div className="">
                                  <p>:</p>
                                </div>
                              </div>
                              <img
                                src={`${baseUrl}/${column.value}`}
                                alt=""
                                className="max-w-[100px] object-cover"
                              />
                            </div>
                          )}
                        </div>
                      );
                    }
                    if (result.TypeField.isDropdown) {
                      return (
                        <div className="flex gap-5">
                          <div className="flex justify-between items-center w-1/2 max-w-[200px]">
                            <div className="font-medium">
                              <p>{result.column}</p>
                            </div>
                            <div className="">
                              <p>:</p>
                            </div>
                          </div>

                          <div className=" min-w-[100px]">
                            <p>
                              {column.FieldDropdown
                                ? column.FieldDropdown.name
                                : result.FieldDropdown?.find(
                                    (item) => item.id === Number(column.value)
                                  )?.name || "-"}
                            </p>
                          </div>
                        </div>
                      );
                    } else if (result.TypeField.isCheckbox) {
                      return (
                        <div className="flex gap-5">
                          <div className="flex justify-between items-center w-1/2 max-w-[200px]">
                            <div className="font-medium">
                              <p>{result.column}</p>
                            </div>
                            <div className="">
                              <p>:</p>
                            </div>
                          </div>

                          <div className=" min-w-[100px]">
                            <p>
                              {column.value &&
                                JSON.parse(column.value)
                                  .map((id: string) => {
                                    return result.FieldDropdown?.find(
                                      (item) => item.id === Number(id)
                                    )?.name;
                                  })
                                  .join("; ")}
                            </p>
                          </div>
                        </div>
                      );
                    } else {
                      return (
                        <div className="flex gap-5">
                          <div className="flex justify-between items-center w-1/2 max-w-[200px]">
                            <div className="font-medium">
                              <p>{result.column}</p>
                            </div>
                            <div className="">
                              <p>:</p>
                            </div>
                          </div>

                          <div className=" min-w-[100px]">
                            <p>{column.value}</p>
                          </div>
                        </div>
                      );
                    }
                  } else {
                    return "";
                  }
                }
              );
              if (!isNotNull) {
                return res;
              }
            })}
        </div>
      </ModalComponent>
      <ModalDeleteComponent
        isOpen={deleteModalOpen}
        onClose={deleteModal}
        title={"Delete Data Inspection"}
        data={detailDataInspection}
        submit={deleteInspection}
      >
        test
      </ModalDeleteComponent>
    </div>
  );
};
