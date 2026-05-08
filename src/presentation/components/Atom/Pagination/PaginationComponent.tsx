/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

interface PaginationProps {
  currentPage: any;
  totalPages: any;
  onPageChange: (page: number) => void;
}

const PaginationComponent: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      onPageChange(page);
    }
  };

  let countpage = currentPage - 1;
  const pages = [];
  for (let i = 1; i <= 3; i++) {
    if (countpage == 0) {
      countpage = 1;
    }

    if (countpage <= totalPages) {
      pages.push(countpage);
    }
    countpage++;
  }

  return (
    <div className="flex items-center gap-4 justify-end mt-3">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-2 relative rounded  hover:bg-gray-100 px-3 py-1.5 text-sm text-neutral-500 transition-all duration-300 "
      >
        Previous
      </button>
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={
            page === currentPage
              ? "relative block rounded  px-3 py-1.5 text-sm  transition-all duration-300 hover:bg-blue-100 bg-primary dark:bg-darkprimary text-white"
              : "bg-transparent text-neutral-600 "
          }
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-2 relative rounded  hover:bg-gray-100 px-3 py-1.5 text-sm text-neutral-500 transition-all duration-300 "
      >
        Next
      </button>
    </div>
  );
};

export default PaginationComponent;
