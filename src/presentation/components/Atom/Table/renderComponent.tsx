/* eslint-disable @typescript-eslint/no-explicit-any */
import { FaMagnifyingGlass } from "react-icons/fa6";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin5Line } from "react-icons/ri";
import BasicButtonComponent from "../Button/BasicButton";
import { convertHexToRGBA } from "../../../../data/utils/hex_utils";
import { IoMdPersonAdd } from "react-icons/io";
import { getNestedValue } from "../../../../data/utils/get_nested_values";
import IconRenderer from "../Icon/IconComponent";
import { useSidebarAccess } from "../../../hooks/global/AccessRightsHooks";
import { BadgeComponent } from "../View/BadgeComponent";

interface Props {
  columns: any[];
  datas: Record<string, any>[];
  editButton?: () => void;
  deleteButton?: () => void;
  detailData: any;
  editedData?: (id: number, data: number) => void;
  addingField?: (data: any) => void;
  dataRole?: Record<string, any>[];
  deleteRole?: (id: number) => void;
  assign?: () => void;
  popUp?: (data: any) => void;
  assignOrder?: () => void;
  detailData2?: any;
  page?: string;
  navigate: (path: string, options?: any) => void;
}

export const TableRenderComponent: React.FC<{ props: Props }> = ({ props }) => {
  const {
    columns,
    datas,
    editButton,
    deleteButton,
    detailData,
    editedData,
    deleteRole,
    assign,
    popUp,
    assignOrder,
    detailData2,
    page,
    navigate,
  } = props;

  const access = useSidebarAccess();

  return (
    <tbody>
      {datas.map((row, rowIndex) => (
        <tr
          key={rowIndex}
          className="bg-surface dark:bg-darksurface1 border-b hover:bg-gray-50 dark:hover:bg-darksurface2"
        >
          {columns.map((column, colIndex) => {
            const valueRaw = getNestedValue(row, column.accessor);
            const value = column.formatter
              ? column.formatter(valueRaw)
              : valueRaw;

            switch (column.type) {
              case "switch":
                return (
                  <td key={colIndex} className="px-6 py-4">
                    <label className="inline-flex relative items-center mr-5 cursor-pointer">
                      {editedData && (
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={
                            parseInt(row[column.accessor]) == 1 ? true : false
                          }
                          readOnly={access?.update ? false : true}
                          onChange={() => {
                            if (!access?.update) return;
                            detailData(row);
                            editedData(
                              row["id"],
                              parseInt(row[column.accessor])
                            );
                          }}
                        />
                      )}

                      <div className="w-11 h-6 bg-gray-200 rounded-full peerpeer-focus:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white dark:peer:cheked:after: after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-surface dark:bg-gray-600 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </td>
                );
              case "map":
                return (
                  <td key={colIndex} className="px-6 py-4">
                    <div className="flex flex-col gap-2">
                      {value.length > 0 ? (
                        value.map((item: any, index: number) => {
                          const valueRaw2 = getNestedValue(
                            item,
                            column.accessor2
                          );
                          const value2 = column.formatter2
                            ? column.formatter2(valueRaw2)
                            : valueRaw2;
                          return (
                            <span
                              key={index}
                              className="w-fit inline-flex items-center justify-between px-2 py-1 me-2 text-sm font-medium text-text-light dark:text-text-dark bg-gray-100 dark:bg-gray-700 rounded "
                            >
                              {value2}
                            </span>
                          );
                        })
                      ) : (
                        <span className="inline-flex items-center justify-between px-2 py-1 me-2 text-sm font-medium text-text-light dark:text-text-dark bg-gray-100 rounded ">
                          -
                        </span>
                      )}
                    </div>
                  </td>
                );
              case "map-role":
                return (
                  <td key={colIndex} className="w-fit">
                    <div className="flex align-center">
                      <div className="flex flex-col gap-2">
                        {row["roleUser"].map((itemRole: any, index: number) => (
                          <span
                            key={index}
                            id="badge-dismiss-red"
                            className="inline-flex items-center justify-between px-2 py-1 me-2 text-sm font-medium text-gray-800 bg-gray-100 rounded "
                          >
                            {itemRole.Role.name}
                            {deleteRole && access?.delete && (
                              <button
                                type="button"
                                className="inline-flex items-center p-1 text-sm text-gray-500 bg-transparent rounded-sm hover:bg-gray-200 hover:text-gray-900 "
                                data-dismiss-target="#badge-dismiss-red"
                                aria-label="Remove"
                                onClick={() => deleteRole(itemRole.id)}
                              >
                                <svg
                                  className="w-2 h-2"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 14 14"
                                >
                                  <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                                  />
                                </svg>
                              </button>
                            )}
                          </span>
                        ))}
                      </div>
                      {/* <div className="flex items-center w-fit">
                        {addingField && access?.update && (
                          <DropdownInputFieldComponent
                            data={dataRole}
                            filter={row}
                            onSubmit={addingField}
                          >
                            <IoAddOutline />
                          </DropdownInputFieldComponent>
                          // <IconButtonComponent onClick={addingField}>
                          //   <IoAddOutline />
                          // </IconButtonComponent>
                        )}
                      </div> */}
                    </div>
                  </td>
                );

              case "image":
                return (
                  <td key={colIndex} className="px-6 py-4">
                    <img src={value} className="max-w-[40px]" />
                  </td>
                );

              case "subColumn":
                return (
                  <td key={colIndex} className="px-6 py-4">
                    <p>{row[column.accessor][column.accessor2]}</p>
                  </td>
                );

              case "badge": {
                const badgeColor = convertHexToRGBA(
                  column.subAccessor
                    ? value?.[column.subAccessor]?.[column.color ?? ""]
                    : value?.[column.color ?? ""],
                  0.2
                );
                const textColor = column.subAccessor
                  ? value?.[column.subAccessor]?.[column.textColor ?? ""]
                  : value?.[column.textColor ?? ""];
                const text = column.subAccessor
                  ? value?.[column.subAccessor]?.[column.accessor2 ?? ""]
                  : value?.[column.accessor2 ?? ""];

                return (
                  <td key={colIndex} className="px-6 py-4">
                    <BadgeComponent
                      badgeColor={badgeColor}
                      textColor={textColor}
                    >
                      {text}
                    </BadgeComponent>
                  </td>
                );
              }

              case "button": {
                const iconName = column.icon ?? "IoAddOutline";
                const iconSet = column.iconSet ?? "io";
                const iconHeight = column.iconHeight ?? "fit";
                const iconWidth = column.iconWidth ?? "full";
                const disabled = column.disableAccessor
                  ? column.disableFormatter
                    ? column.disableFormatter(
                        getNestedValue(row, column.disableAccessor)
                      )
                    : getNestedValue(row, column.disableAccessor)
                  : false;
                return (
                  <td key={colIndex} className="px-6 py-4">
                    <BasicButtonComponent
                      onClick={() => popUp?.(row)}
                      width={iconWidth}
                      height={iconHeight}
                      color={column.color}
                      textColor={column.textColor}
                      disabled={disabled}
                    >
                      <IconRenderer iconSet={iconSet} iconName={iconName} />
                      {column.accessor}
                    </BasicButtonComponent>
                  </td>
                );
              }

              case "url":
                return (
                  <td key={colIndex} className="px-6 py-4">
                    <div className="w-fit">
                      <BasicButtonComponent
                        onClick={() => {
                          if (!page) {
                            navigate(row[column.accessor].toString(), {
                              state: row,
                            });
                          } else {
                            navigate(row[column.accessor].toString(), {
                              state: {
                                data: row,
                                page: page,
                              },
                            });
                          }
                        }}
                      >
                        <div className="flex  items-center gap-2">
                          <FaMagnifyingGlass />
                        </div>
                      </BasicButtonComponent>
                    </div>
                  </td>
                );

              case "map_order_jasa":
                return (
                  <td key={colIndex} className="px-6 py-4">
                    <div className="flex flex-col gap-5">
                      {row[column.accessor].map((item: any, i: number) => (
                        <div
                          key={i}
                          className="flex gap-5 items-center font-semibold"
                        >
                          <div className="w-fit">
                            <BasicButtonComponent
                              onClick={() =>
                                navigate(row[column.url], {
                                  state: { data: item, page },
                                })
                              }
                            >
                              <p className="text-white text-nowrap w-full font-semibold">
                                {item.jasa}
                              </p>

                              <FaMagnifyingGlass />
                            </BasicButtonComponent>
                          </div>
                          {assignOrder && access?.update && (
                            <div className="w-fit">
                              <button
                                className="bg-green-300 rounded-full w-[24px] h-[24px] flex items-center justify-center"
                                onClick={() => {
                                  detailData2?.(item);
                                  assignOrder();
                                }}
                              >
                                <IoMdPersonAdd />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </td>
                );

              default:
                return (
                  <td
                    key={colIndex}
                    className="px-6 py-4 text-text-light dark:text-text-dark"
                  >
                    {value}
                  </td>
                );
            }
          })}

          {assign && access?.update && (
            <td className="text-center align-middle">
              <button
                className="bg-green-300 rounded-full w-[24px] h-[24px]"
                onClick={() => {
                  assign();
                  detailData(row);
                }}
              >
                <IoMdPersonAdd className="w-full" />
              </button>
            </td>
          )}

          <td className="text-center align-middle">
            {editButton && access?.update && (
              <button
                onClick={() => {
                  detailData(row);
                  editButton();
                }}
              >
                <MdEdit className="w-full text-blue-500 dark:text-blue-400 mr-2" />
              </button>
            )}
            {deleteButton && access?.delete && (
              <button
                onClick={() => {
                  detailData(row);
                  deleteButton();
                }}
              >
                <RiDeleteBin5Line className="w-full text-red-500 dark:text-red-400" />
              </button>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  );
};
