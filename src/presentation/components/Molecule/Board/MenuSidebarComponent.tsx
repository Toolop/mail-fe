/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FaAngleDown, FaAngleRight } from "react-icons/fa";
import SubSidebar from "./SubSidebarComponent";
import IconRenderer from "../../Atom/Icon/IconComponent";
import { setSidebarId } from "../../../../redux/actions/pageActions";

interface SubSidebarProps {
  isExpand: boolean;
  data: any;
}

const MenuSidebar: React.FC<SubSidebarProps> = ({ isExpand, data }) => {
  const [isSubSidebar, setSubSidebar] = useState<boolean>(false);
  const { routeName } = useSelector((state: any) => state.pageReducer);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isSubLink =
    data.path === "-" ||
    data.path === null ||
    data.path === "#" ||
    data.subSidebar?.length > 0;

  const handleClick = () => {
    if (isExpand) {
      setSubSidebar((prev) => !prev);
    }
  };

  const handleMouseEnter = () => {
    if (!isExpand) {
      setSubSidebar(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isExpand) {
      setSubSidebar(false);
    }
  };

  const handleSetSidebar = (id: number) => {
    if (!isSubSidebar) {
      dispatch(setSidebarId(id));
    }
  };

  const commonButtonClass =
    routeName === data.name ||
    (!isSubSidebar && routeName.split("/")[0] === data.name)
      ? `p-2 h-[33px] flex justify-between rounded items-center gap-3 bg-primary-others text-primary dark:text-darkprimary hover:bg-[#DDE3F1] dark:bg-black no-underline w-full`
      : `p-2 h-[33px] flex justify-between rounded items-center gap-3 text-[#5D6166] hover:bg-[#DDE3F1] dark:hover:bg-darkbg no-underline w-full`;

  const iconAndText = (
    <>
      <div className={`flex items-center gap-3`}>
        <div
          className={`w-[24px] text-center z-2 duration-300 ${
            isExpand ? "translate-x-0" : "translate-x-2"
          }`}
        >
          <IconRenderer iconSet="fa" iconName={data.icon} />
        </div>

        <p className={`  ${isExpand ? "text-nowrap	" : " opacity-0 hidden"}`}>
          {data.name}
        </p>
      </div>

      {isExpand ? (
        <FaAngleDown
          className={`w-6 h-6 transition-transform transform 
            ${isSubSidebar ? "rotate-180" : ""} 
            ${data.subSidebar.length === 0 ? "hidden" : ""}`}
        />
      ) : (
        <FaAngleRight
          className={`transition-transform transform 
            ${isSubSidebar ? "rotate-180" : ""} 
            ${data.subSidebar.length === 0 ? "hidden" : ""}`}
        />
      )}
    </>
  );

  return (
    <div
      className="w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isSubLink ? (
        <button onClick={handleClick} className={commonButtonClass}>
          {iconAndText}
        </button>
      ) : (
        <Link
          to={data.path === "-" || data.path == null ? "#" : `${data.path}`}
          onClick={(e) => {
            e.preventDefault();
            handleSetSidebar(data.id);
            data.path && navigate(data.path);
          }}
          className={commonButtonClass}
        >
          {iconAndText}
        </Link>
      )}

      {/* SubSidebar hover-enabled only when not expanded */}
      <div className={`w-full ${!isExpand ? "relative" : ""}`}>
        <SubSidebar
          SidebarOpen={isSubSidebar}
          sidebarId={data.id}
          data={data.subSidebar}
          isExpand={isExpand}
          routeName={routeName}
        />
      </div>
    </div>
  );
};

export default MenuSidebar;
