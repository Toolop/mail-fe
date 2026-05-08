import { TypeFieldEntities } from "../master/TypeFieldEntities";
import { WorksheetFieldDropdownEntities } from "./WorksheetDropdown";

export class FieldEntities {
  constructor(
    public id: number,
    public column: string,
    public typeFieldId: string,
    public isRequired: boolean,
    public menuId: number,
    public TypeField: TypeFieldEntities,
    public value: string | null,
    public FieldDropdown: WorksheetFieldDropdownEntities[]
  ) {}
}
export class FieldCreateEntities {
  constructor(
    public id: number | undefined,
    public column: string,
    public typeFieldId: string,
    public isRequired: boolean,
    public menuId: number
  ) {}
}

export class FieldUpdateEntities {
  constructor(
    public column: string,
    public typeFieldId: string,
    public isRequired: number,
    public menuId: number
  ) {}
}

export class FieldQueryEntities {
  constructor(
    public page: number,
    public limit: number,
    public search: string,
    public menuId: number,
    public hidden: string
  ) {}
}

export const column = [
  { header: "column", accessor: "column" },
  { header: "type", accessor: "type" },
  { header: "isRequired", accessor: "isRequired", type: "switch" },
];
