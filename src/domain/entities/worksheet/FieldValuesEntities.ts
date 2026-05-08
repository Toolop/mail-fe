import { WorksheetFieldDropdownEntities } from "./WorksheetDropdown";
import { FieldEntities } from "./WorksheetFieldEntities";

export class FieldValuesEntities {
  constructor(
    public id: number,
    public fieldId: number,
    public value: string,
    public onSubmitId: string,
    public Field: FieldEntities,
    public FieldDropdown: WorksheetFieldDropdownEntities,
    public type: string
  ) {}
}
export class FieldValuesCreateEntities {
  constructor(
    public value: string | null,
    public fieldId: number,
    public isFile: boolean | false
  ) {}
}
export class FieldValuesUpdateEntities {
  constructor(
    public id: number | null,
    public value: string | null,
    public fieldId: number,
    public isFile: boolean | false
  ) {}
}
export class ExcelValuesCreateEntities {
  constructor(public file: string) {}
}
export class ExcelValuesUpdateEntities {
  constructor(public file: string) {}
}
export class FieldValuesQueryEntities {
  constructor(
    public page: number,
    public limit: number,
    public search: string,
    public menuId: number,
    public noOrder: string
  ) {}
}
