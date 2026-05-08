/* eslint-disable @typescript-eslint/no-explicit-any */

import { useNavigate } from "react-router-dom";
import NullDataComponent from "../NullData/NullDataComponent";
import { TableRenderComponent } from "./renderComponent";
import { useSidebarAccess } from "../../../hooks/global/AccessRightsHooks";

interface TableProps {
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
  isLoading?: boolean;
  assignOrder?: () => void;
  detailData2?: any;
  page?: string;
}

export const TableComponent: React.FC<TableProps> = ({
  columns,
  datas,
  editButton,
  deleteButton,
  detailData,
  editedData,
  addingField,
  dataRole,
  deleteRole,
  assign,
  popUp,
  isLoading,
  assignOrder,
  detailData2,
  page,
}) => {
  const navigate = useNavigate();
  const access = useSidebarAccess();

  return (
    <div className="w-full h-full">
      <div className="w-full h-fit overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-darkbg">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 text-text-light dark:text-text-dark align-middle py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-left"
                >
                  {column.header}
                </th>
              ))}
              {assign && access?.update && (
                <th className="px-6 text-text-light dark:text-text-dark py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-center">
                  Tambah User
                </th>
              )}
              {((editButton && access?.update) ||
                (deleteButton && access?.delete)) && (
                <th className="px-6 text-text-light dark:text-text-dark py-3 text-xs uppercase border-l-0 border-r-0 whitespace-pre-line font-semibold text-center">
                  Action
                </th>
              )}
            </tr>
          </thead>

          {isLoading ? (
            <tbody>
              {Array.from({ length: 5 }).map((_, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="bg-surface dark:bg-darksurface1 border-b animate-pulse"
                >
                  {columns.map((_, colIndex) => (
                    <td key={colIndex}>
                      <div className="h-5 bg-gray-200 rounded-md dark:bg-gray-700 m-2" />
                    </td>
                  ))}
                  {assign && access?.update && (
                    <td className="px-6 py-4">
                      <div className="h-5 bg-gray-200 rounded-md dark:bg-gray-700 m-2" />
                    </td>
                  )}
                  {((editButton && access?.update) ||
                    (deleteButton && access?.delete)) && (
                    <td className="px-6 py-4">
                      <div className="h-5 bg-gray-200 rounded-md dark:bg-gray-700 m-2" />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          ) : datas.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={columns.length + 2}>
                  <NullDataComponent />
                </td>
              </tr>
            </tbody>
          ) : (
            <TableRenderComponent
              props={{
                columns,
                datas,
                editButton,
                deleteButton,
                detailData,
                editedData,
                addingField,
                dataRole,
                deleteRole,
                assign,
                popUp,
                assignOrder,
                detailData2,
                page,
                navigate,
              }}
            />
          )}
        </table>
      </div>
    </div>
  );
};
