import { PageActionTypes, ROUTE_PAGE_NAME, SET_SIDEBAR_ID } from "../actions/pageActions";

const initialSidebarId = Number(localStorage.getItem("sidebarId")) || 0;

const initialState = {
  routeName: "Home",
  sidebarId: initialSidebarId,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function pageReducer(state = initialState, action: PageActionTypes) {
  switch (action.type) {
    case ROUTE_PAGE_NAME:
      return { ...state, routeName: action.payload };
    case SET_SIDEBAR_ID:
      localStorage.setItem("sidebarId", String(action.payload));
      return { ...state, sidebarId: action.payload };
    default:
      return state;
  }
}

export default pageReducer;
