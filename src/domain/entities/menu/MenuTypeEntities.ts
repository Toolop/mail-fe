export class TypeMenuEntities {
  constructor(public id: number, public name: string) {}
}

export class TypeMenuQueryEntities {
  constructor(
    public page: number,
    public limit: number,
    public search: string
  ) {}
}

export const TypeMenuColumn = [{ header: "Nama Type Menu", accessor: "name" }];
