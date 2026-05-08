import { useLocation } from "react-router-dom";
import Breadcrumbs from "../../components/Molecule/Board/BreadCumbsComponent";
import { Permission } from "../../components/Molecule/Permission";
import { RoleEntities } from "../../../domain/entities/user/RoleEntities";
import { SidebarHooks } from "../../hooks/SidebarHooks";
import { RoleSidebarHooks } from "../../hooks/RoleSidebarHooks";
import { useEffect, useState } from "react";
import { QuerySidebarHooks } from "../../hooks/QuerySidebarHooks";

const PermissionDetailPage = () => {
  const location = useLocation();

  const state = location.state as RoleEntities;

  const { data: dataSidebar, loading: loadingSidebar } = SidebarHooks();
  const {
    data: dataRoleSidebar,
    loading: loadingRoleSidebar,
    postRoleSidebars,
    loadingSubmit,
    change,
    setChangeRole,
  } = RoleSidebarHooks(state.id);
  const {
    data: dataQuerySidebar,
    loading: loadingQuerySidebar,
  } = QuerySidebarHooks();

  const [loadingData, setLoadingData] = useState<boolean>(true);

  useEffect(() => {
    setLoadingData(loadingSidebar || loadingRoleSidebar || loadingQuerySidebar);
  }, [loadingSidebar, loadingRoleSidebar, loadingQuerySidebar, change]);

  const breadcrumbDataPermission = [
    { name: "permission", path: "/permission" },
    { name: state.name, path: `#`, state: state },
  ];

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataPermission} />
      <div className="w-full h-fit lg:h-full p-5 bg-surface dark:bg-darksurface1">
        <div className=" w-full flex gap-5 flex-wrap items-center justify-between">
          <h5>{state.name}</h5>
        </div>

        <div className="mt-5"></div>

        <Permission
          roleId={state.id}
          data={dataRoleSidebar}
          loading={loadingData}
          sidebars={dataSidebar}
          queries={dataQuerySidebar}
          onSubmit={postRoleSidebars}
          loadingSubmit={loadingSubmit}
          setChange={setChangeRole}
        />
      </div>
    </div>
  );
};

export default PermissionDetailPage;
