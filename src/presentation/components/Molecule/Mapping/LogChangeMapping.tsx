import { useEffect } from "react";

import { LogMenuHooks } from "../../../hooks/LogMenuHooks";
import { dateFormatUtils } from "../../../../data/utils/date_format_utils";
import PaginationComponent from "../../Atom/Pagination/PaginationComponent";

interface LogChangeProps {
  id: number;
  limit?: number;
  isPaging?: boolean;
}

export const LogChangeMapping: React.FC<LogChangeProps> = ({
  id,
  limit = 5,
  isPaging = false,
}) => {
  const { dataLogMenu, paging, setPage, loadingLogMenu } = LogMenuHooks(
    id,
    limit
  );
  const totalPages = paging?.totalPage;
  const handlePageChange = (page: number) => {
    setPage(page);
  };

  const currentPage = paging?.pageNow;

  useEffect(() => {}, []);

  return (
    <div className="w-full h-full">
      <div className="flex flex-1 flex-col p-5 border mt-2">
        {!loadingLogMenu ? (
          <div>
            <ol className="relative border-s border-gray-200 dark:border-gray-700">
              {dataLogMenu &&
                dataLogMenu.map((data, index) => (
                  <li className="mb-10 ms-4" key={index}>
                    <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
                    <div className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
                      {dateFormatUtils(data.createdAt)}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {data.commit}
                    </h3>
                    <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">
                      {data.User && data.User.name}
                    </p>
                  </li>
                ))}
            </ol>
            {isPaging && (
              <PaginationComponent
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        ) : (
          <ol className="relative border-s border-gray-200 dark:border-gray-700">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index}>
                {" "}
                <li className="mb-10 ms-4" key={index}>
                  <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
                  <div className="flex flex-col gap-3">
                    <div className="mb-1 text-sm h-5 w-1/6 font-normal leading-none bg-gray-200 text-gray-400 dark:text-gray-500 animate-pulse"></div>
                    <div className="text-lg h-5 font-semibold bg-gray-200  text-gray-900 dark:text-white animate-pulse"></div>
                    <div className="mb-4 text-base h-5 w-1/4 bg-gray-200 font-normal text-gray-500 dark:text-gray-400 animate-pulse"></div>
                  </div>
                </li>
              </div>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
};
