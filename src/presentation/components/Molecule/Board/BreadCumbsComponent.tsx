import React from "react";
import { Link, useNavigate } from "react-router-dom";

interface BreadcrumbProps {
  paths: { name: string; path: string; state?: unknown; disable?: boolean }[];
}

const Breadcrumbs: React.FC<BreadcrumbProps> = ({ paths }) => {
  const navigate = useNavigate();
  return (
    <nav className="w-full mb-[-20px]">
      <ol className="flex w-full flex-wrap items-center rounded-m px-4 py-2">
        {paths.map((breadcrumb, index) => {
          const isLast = index === paths.length - 1;
          const isBack = index === paths.length - 2;

          return (
            <li
              key={index}
              className={`flex cursor-pointer items-center text-sm text-slate-500 transition-colors duration-300 hover:text-slate-800 ${
                isLast ? "active" : ""
              }`}
              aria-current={isLast ? "page" : undefined}
            >
              {isLast || breadcrumb.disable ? (
                <div className="flex">
                  {breadcrumb.name}
                  {!isLast && <span className="pointer-events-none mx-2 text-slate-800">
                    /
                  </span>}
                </div>
              ) : isBack ? (
                <div className="flex">
                  <button
                    className="flex items-center text-sm text-gray-500 hover:text-blue-600 focus:outline-none focus:text-blue-600"
                    onClick={() => navigate(-1)}
                  >
                    {breadcrumb.name}
                  </button>
                  <span className="pointer-events-none mx-2 text-slate-800">
                    /
                  </span>
                </div>
              ) : (
                <div className="flex">
                  <Link
                    className="flex items-center text-sm text-gray-500 hover:text-blue-600 focus:outline-none focus:text-blue-600"
                    to={breadcrumb.path}
                    state={breadcrumb.state}
                  >
                    {breadcrumb.name}
                  </Link>
                  <span className="pointer-events-none mx-2 text-slate-800">
                    /
                  </span>
                </div>
              )}{" "}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
