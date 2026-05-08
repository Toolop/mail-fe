import { useEffect, useRef, useState } from "react";
import logoApp from "/LogoApp.png";
import logoAppDark from "/LogoApp_White.png";
import ScreenSizeHooks from "../../../hooks/ScreenSizeComponents";
import MenuSidebar from "./MenuSidebarComponent";
import { RoleSidebarHooks } from "../../../hooks/RoleSidebarHooks";
import { useSelector } from "react-redux";

interface SidebarProps {
  handleClick: (value: boolean) => void;
  sidebarOpen: boolean;
}
const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, handleClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const activeRole = useSelector(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (state: any) =>
      state.authReducer.auth && state.authReducer.auth.activeRole
  );

  const { data, loading, setChangeRole } = RoleSidebarHooks(activeRole.id, true);
  const [isExpand, setExpand] = useState(true);
  const screenSize = ScreenSizeHooks();

  useEffect(() => {
    if (screenSize.width < 640) {
      setExpand(true);
    }

    function handleClickOutside(event: Event) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handleClick(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClick, ref, screenSize.width, sidebarOpen]);

  useEffect(() => {
    setChangeRole();
    setExpand(true); // reset to expanded on role change
  }, [activeRole]);

  return (
    <div
      ref={ref}
      className={
        screenSize.width <= 640
          ? `delay-150 w-3/5 h-screen absolute bg-surface dark:bg-darksurface2  ${
              sidebarOpen
                ? "translate-x-0 shadow-[0_0px_0px_1000000px_rgba(0,0,0,0.50)] "
                : "-translate-x-full "
            } transition ease-in-out delay-150  p-3 flex flex-col gap-5 z-10 `
          : `flex  p-3 flex-col gap-3  max-w-[300px]  ${
              isExpand ? "w-[200px]" : "w-[75px]"
            } transition-widht duration-300  
            ease-in-out relative bg-surface dark:bg-darksurface2`
      }
    >
      <button
        onClick={() => {
          handleClick(false);
          if (screenSize.width > 640) {
            setExpand(!isExpand);
          }
        }}
        className={`transition ease-in-out flex items-end justify-start h-[30px] gap-1 relative  mb-3 ${
          isExpand ? "w-[180px] translate-x-0" : ""
        }`}
      >
        <img
          src={logoApp}
          className={`h-full w-fit text-primary dark:text-darkprimary block dark:hidden ${
            isExpand ? "translate-x-0" : "translate-x-3"
          }`}
        />
        <img
          src={logoAppDark}
          className={`h-full w-fit text-primary dark:text-darkprimary hidden dark:block ${
            isExpand ? "translate-x-0" : "translate-x-3"
          }`}
        />

        <h6
          className={`transition-all ease-in-out duration-500 ${
            isExpand ? "opacity-100" : "opacity-0 hidden"
          }`}
        >
          Sucofindo
        </h6>
      </button>

      {loading ? (
        <div className="bg-surface dark:bg-darksurface2 border-b animate-pulse flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index}>
              <div className="h-5 bg-gray-200 rounded-md dark:bg-gray-900 m-2"></div>
            </div>
          ))}
        </div>
      ) : (
        data &&
        data.map((dataSidebar, index) => (
          <MenuSidebar
            data={dataSidebar.Sidebar}
            isExpand={isExpand}
            key={index}
          />
        ))
      )}
    </div>
  );
};
export default Sidebar;