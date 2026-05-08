import { QueryEntities } from "../global/QueryEntities";
import { JasaEntities } from "../master/JasaEntities";
import { TypeMenuEntities } from "./MenuTypeEntities";

export class MenuEntities {
  constructor(
    public id: number,
    public name: string,
    public icon: string,
    public ATTRIBUTE3: string,
    public typeMenuId: number,
    public typeMenu: TypeMenuEntities,
    public StatusAvalaible: boolean,
    public AcceptanceAvailable: boolean,
    public template: string,
    public templatePDF: string,
    public attachment: string,
    public attachmentPDF: string,
    public size: number,
    public jasa: JasaEntities
  ) {}
}
export class MenuCreateEntities {
  constructor(
    public name: string,
    public icon: string,
    public ATTRIBUTE3: string,
    public typeMenuId: number,
    public template: string | null,
    public attachment: string | null,
    public size: number | null
  ) {}
}

export class MenuUpdateEntities {
  constructor(
    public name: string,
    public icon: string,
    public ATTRIBUTE3: string,
    public typeMenuId: number,
    public StatusAvalaible?: boolean | null,
    public AcceptanceAvailable?: boolean | null
  ) {}
}
export class MenuPatchTemplateEntities {
  constructor(public file: string) {}
}

export class MenuQueryEntities extends QueryEntities {
  constructor(
    public page: number,
    public limit: number,
    public search: string,
    public jasa: string
  ) {
    super(page, limit, search);
  }
}

export const MenuColumn = [
  { header: "Nama Menu", accessor: "name" },
  { header: "Icon", accessor: "icon", type: "image" },
  { header: "Jasa", accessor: "ATTRIBUTE3" },
  {
    header: "Tipe Menu",
    accessor: "typeMenu",
    accessor2: "name",
    type: "subColumn",
  },
  { header: "Form", accessor: "name", type: "url" },
];
