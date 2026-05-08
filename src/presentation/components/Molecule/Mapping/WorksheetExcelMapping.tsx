import { WorksheetFieldHooks } from "../../../hooks/WorksheetFieldsHooks";
import PaginationComponent from "../../Atom/Pagination/PaginationComponent";
interface WorksheetExcelProps {
  id: number;
}

export const WorksheetExcelMapping: React.FC<WorksheetExcelProps> = ({
  id,
}) => {
  const { dataField, paging, setPage, loading } = WorksheetFieldHooks(
    id,
    "",
    "Excel",
    10
  );
  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };

  const currentPage = paging?.pageNow;

  return (
    <div className="w-full h-full">
      {!loading ? (
        <div className="flex flex-1 flex-col p-5 border mt-2">
          {dataField &&
            dataField.map((field, index) =>
              field.TypeField.name == "Excel" ? (
                <div className="flex" key={index}>
                  <p>{index + 1}. </p>
                  <p>{field.column}</p>
                </div>
              ) : (
                ""
              )
            )}
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      ) : (
        <div className="relative border-s border-gray-200 dark:border-gray-700 flex flex-1 flex-col p-5 border mt-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index}>
              {" "}
              <div className="mb-4 text-base h-5  bg-gray-200 font-normal text-gray-500 dark:text-gray-400 animate-pulse"></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
