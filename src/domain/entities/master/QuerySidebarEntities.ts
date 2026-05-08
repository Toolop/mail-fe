export interface QuerySidebarEntities {
  id: number;
  name: string;
  query: string;
}

export enum QuerySidebarFilter {
  Assign = "useAssign=1",
  Portofolio = "usePotofolio=1",
  SubPortofolio = "useSubPotofolio=1",
  UnitKerja = "useUnitKerja=1",
}