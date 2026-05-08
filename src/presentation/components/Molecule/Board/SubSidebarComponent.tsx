import { Link, useNavigate } from "react-router-dom";
import { SubSidebarEntities } from "../../../../domain/entities/user/SubSidebarEntities";
import { useDispatch } from "react-redux";
import { setSidebarId } from "../../../../redux/actions/pageActions";

interface SubSidebarProps {
  SidebarOpen: boolean;
  sidebarId: number;
  data: SubSidebarEntities[];
  routeName: string;
  isExpand?: boolean;
}
const SubSidebar: React.FC<SubSidebarProps> = ({
  SidebarOpen,
  sidebarId,
  data,
  isExpand = true,
  routeName,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (!SidebarOpen || data.length === 0) return null;

  const handleSetSidebar = (id: number) => {
    dispatch(setSidebarId(id));
  };

  return (
    <div
      className={
        isExpand
          ? "ml-4 mt-1 flex flex-col" // Normal inline behavior
          : "absolute left-full top-[-40px]  ml-1 w-48 bg-white dark:bg-darkbg shadow-lg rounded z-50 p-2" // Absolute hover dropdown
      }
    >
      {data.map((item, index) => (
        <Link
          to={item.path != null ? `${item.path}` : "#"}
          onClick={(e) => {
            e.preventDefault();
            handleSetSidebar(sidebarId);
            item.path && navigate(item.path);
          }}
          className={
            !SidebarOpen
              ? "opacity-0 hidden"
              : `p-2 h-[33px] flex justify-start rounded items-center gap-3 no-underline ml-1 ${
                  item.name == routeName.split("/")[1]
                    ? "bg-primary-others text-primary dark:text-darkprimary font-semibold"
                    : "text-[#C6C6C6] hover:bg-[#DDE3F1] dark:hover:bg-darkbg"
                }`
          }
          key={index}
        >
          <p className="ml-5">{item.name}</p>
        </Link>
      ))}
    </div>
  );
};

export default SubSidebar;
