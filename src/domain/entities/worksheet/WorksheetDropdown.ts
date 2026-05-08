export class WorksheetFieldDropdownEntities {
  constructor(public id: number, public name: string, public fieldId: number) {}
}
export class WorksheetFieldDropdownCreateEntities {
  constructor(public id: number, public name: string, public fieldId: number) {}
}

export class WorksheetFieldDropdownUpdateEntities {
  constructor(public id: number, public name: string, public fieldId: number) {}
}

export class WorksheetFieldDropdownQueryEntities {
  constructor(
    public search: string,
    public fieldId?: number,
    public page?: number,
    public limit?: number
  ) {}
}

export const WorksheetFieldDropdownColumn = [
  { header: "name", accessor: "name" },
];
