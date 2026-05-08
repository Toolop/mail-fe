import { Outlet } from "react-router-dom";
import { useState } from "react";
import Header from "./HeaderComponent";
import Sidebar from "./SidebarComponent";
import { useSidebarAccess } from "../../../hooks/global/AccessRightsHooks";
import WarningComponent from "../../Atom/NullData/WarningComponent";
// import SidebarAdmin from "../../molecules/sidebarAdmin";
// import Header from "../../molecules/header";

const BoardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const access = useSidebarAccess();
  const toggle = (value?: boolean) => {
    setSidebarOpen(value != null ? value : !sidebarOpen);
  };

  return (
    <div className="w-screen h-screen">
      <div className="relative flex h-screen overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} handleClick={toggle} />
        <div className="flex flex-1 flex-col overflow-x-hidden bg-background dark:bg-darkbg">
          <Header handleClick={toggle} />
          <main className="h-full relative overflow-y-auto">
            <div className="h-full lg:ml-[-10px] lg:mt-[-15px] p-4 md:p-6 2xl:p-7 overflow-y-auto -z-50 ">
              {!access?.read ? (
                <div className="w-full h-full flex justify-center items-center mt-10">
                  <WarningComponent
                    title="You are not authorized to view this page"
                    size="half"
                  />
                </div>
              ) : (
                <Outlet />
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default BoardLayout;
