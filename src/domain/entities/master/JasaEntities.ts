import { QueryEntities } from "../global/QueryEntities";

export class JasaEntities {
  constructor(
    public ATTRIBUTE3: string,
    public DESCRIPTION: string,
    public SALES_ACCOUNT: string,
    public SEGMENT7: string,
    public SEGMENT8: string
  ) {}
}

export class JasaEntitiesDetail {
  constructor(public ATTRIBUTE3: string) {}
}

export class JasaQueryEntities extends QueryEntities {}
export const JasaColumn = [
  { header: "Kode", accessor: "ATTRIBUTE3" },
  { header: "Description", accessor: "DESCRIPTION" },
  { header: "Sales Account", accessor: "SALES_ACCOUNT" },
  {
    header: "Portofolio",
    accessor: "Portofolio",
    accessor2: "PORTOFOLIO",
    type: "subColumn",
  },

  {
    header: "SubPortofolio",
    accessor: "SubPortofolio",
    accessor2: "SUBPORTOFOLIO",
    type: "subColumn",
  },
];
