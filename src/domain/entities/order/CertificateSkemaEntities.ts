import { QueryEntities } from "../global/QueryEntities";
import { PortofolioEntities } from "../master/PortofolioEntities";
import { SubPortofolioEntities } from "../master/SubPortofolioEntities";
import { CertificateMappingValuesEntities } from "./CertificateMappingValueEntities";

export interface CertificateSkemaEntities {
  id: number;
  reviewerEmail: string;
  approverEmail: string;
  name?: string | null;
  menuId: number;
  skemaDataId: number;
  kodePortofolio: string;
  kodeSubPortofolio: string;
  kodeJasa: string;
  CertificateMappingValue?: CertificateMappingValuesEntities[];
  SubPortofolio?: SubPortofolioEntities;
  Portofolio?: PortofolioEntities;
  id_file?: string | null;
  lang: string | null;
  en_pdf?: string | null;
  id_pdf?: string | null;
  isDelete: boolean;
}
export interface CertificateSkemaCreateEntities {
  reviewerEmail?: string;
  approverEmail?: string;
  name?: string | null;
  menuId?: number;
  skemaDataId?: number;
  kodePortofolio?: string;
  kodeSubPortofolio?: string;
  kodeJasa?: string;
  lang?: string | null;
  en_pdf?: string | null;
  id_pdf?: string | null;
  CertificateMappingValue: {
    create: CertificateMappingValuesEntities[];
  };
}
export interface CertificateSkemaUpdateEntities {
  reviewerEmail: string;
  approverEmail: string;
  menuId: number;
  skemaDataId: number;
  kodePortofolio: string;
  kodeSubportofolio: string;
  kodeJasa: string;
}
export interface CertificateSkemaQueryEntities extends QueryEntities {
  menuId?: number;
}
