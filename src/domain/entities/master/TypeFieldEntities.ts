export class TypeFieldEntities {
  constructor(
    public id: number,
    public name: string,
    public isFile: boolean,
    public isDate: boolean,
    public isNumber: boolean,
    public isText: boolean,
    public isTextArea: boolean,
    public isImage: boolean,
    public isFloat: boolean,
    public isDropdown: boolean,
    public isCheckbox: boolean,
    public isExcel: boolean,
    public isIot: boolean
  ) {}
}

export class TypeFieldQueryEntities {
  constructor(
    public page: number,
    public limit: number,
    public search: string
  ) {}
}

export const TypeFieldColumn = [
  { header: "Nama Type Field", accessor: "name" },
];

export const getFieldType = (typeField: TypeFieldEntities): string => {
  if (typeField.isText) return "text";
  if (typeField.isTextArea) return "textarea";
  if (typeField.isNumber) return "number";
  if (typeField.isFloat) return "float";
  if (typeField.isDate) return "date";
  if (typeField.isDropdown) return "dropdown";
  if (typeField.isCheckbox) return "checkbox";
  if (typeField.isImage) return "image";
  if (typeField.isFile) return "file";
  if (typeField.isExcel) return "excel";
  if (typeField.isIot) return "iot";
  return "unknown";
};
