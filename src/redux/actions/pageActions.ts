export const ROUTE_PAGE_NAME = "ROUTE_PAGE_NAME";
export const SET_SIDEBAR_ID = "SET_SIDEBAR_ID";

interface RoutePageNameAction {
  type: typeof ROUTE_PAGE_NAME;
  payload: string;
}

interface UpdateRolesAction {
  type: typeof SET_SIDEBAR_ID;
  payload: number;
}

export type PageActionTypes =
  | RoutePageNameAction
  | UpdateRolesAction;


export const setSidebarId = (sidebarId: number) => {
  return ({
    type: SET_SIDEBAR_ID,
    payload: sidebarId,
  })
};

export const routePageName = (data: string) => ({
  type: ROUTE_PAGE_NAME,
  payload: data,
});
