import { QueryEntities } from "../global/QueryEntities";
import { FieldEntities } from "../worksheet/WorksheetFieldEntities";

export interface CertificateMappingValuesEntities {
  id: number;
  keyValue: string;
  fieldId: number;
  skemaCertificateId: number;
  isDelete: boolean;
  Field?: FieldEntities;
}

export interface CertificateMappingValuesCreateEntities {
  keyValue: string;
  fieldId: number;
  skemaCertificateId: number;
}

export interface CertificateMappingValuesUpdateEntities {
  keyValue: string;
  fieldId: number;
  skemaCertificateId: number;
}

export interface CertificateMappingValuesQueryEntities extends QueryEntities {
  skemaCertificateId?: number;
}
