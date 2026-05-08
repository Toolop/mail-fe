/* eslint-disable @typescript-eslint/no-explicit-any */
export class ECertificateEntities {
  constructor(
    public id: number,
    public skema_data: string,
    public portofolio: string,
    public sub_portofolio: string,
    public jasa: string,
    public kode_portofolio: string,
    public kode_subportofolio: string,
    public kode_jasa: string,
    public file_template_pdf: string | undefined,
    public file_template_en_pdf: string | undefined,
    public link_file_id: string | undefined,
    public link_file_en: string | undefined
  ) {}
}

export class ECertificateSkemaDataEntities {
  constructor(
    public data_skema: ECertificateEntities,
    public data_template: [],
    public data_key_value: ECertificateDataKeyValueEntities[]
  ) {}
}

export class ECertificateCreateMasterEntities {
  constructor(public key_value: string, public data_value: number) {}
}

class ECertificateDataKeyValueEntities {
  constructor(public key_value: string) {}
}

export class ECertificateQueryEntities {
  constructor(public kode_subportofolio: string) {}
}

export class ECertificateTemplateQueryEntities {
  constructor(
    public lang: string | "id&en",
    public skema_data: string | undefined,
    public kode_portofolio: string | undefined,
    public kode_subportofolio: string | undefined,
    public kode_jasa: string | undefined,
    public drafter_email: string | undefined,
    public reviewer_email: string | undefined,
    public approver_email: string | undefined,
    public id_skema_data: number | undefined,
    public link_file_id: string | undefined,
    public link_file_en: string | undefined
  ) {}
}

export class ECertificateCreateEntities {
  constructor(
    public lang: string | null,
    public no_order: string,
    public kode_pendukung: string,
    public skema_data: string,
    public id_skema_data: number,
    public drafter_email: string,
    public customer_email: string,
    public customer: string,
    public customer_alamat: string,
    public status_sub_template: number | 0,
    public id_sub_template?: string | "",
    public metode?: string | 0,
    public key_value?: any,
    public value?: any,
    public column?: any,
    public reviewer_email?: string,
    public approver_email?: string
  ) {}
}

export class CertificateDetailEntities {
  public constructor(
    public detail_sertifikat: CertificateDetailSertifikatEntities,
    public log_sertifikat: CertificateDetailLogEntities[]
  ) {}
}

export class CertificateDetailSertifikatEntities {
  constructor(
    public id: number,
    public id_skema_data: number,
    public no_sertifikat: string | null,
    public customer: string,
    public customer_email: string,
    public customer_alamat: string,
    public no_registrasi: string,
    public kode_pendukung: string,
    public metode: string,
    public passcode: string | null,
    public status: string,
    public qr: string,
    public approver: string | null,
    public file_pdf_draft: string,
    public file_pdf_digital: string,
    public file_pdf_attachment: string,
    public file_pdf_cetak: string,
    public qr_code: string
  ) {}
}

class CertificateDetailLogEntities {
  constructor(public status: string, public last_updated: Date) {}
}

export class ECertificateAttachmentUpdateEntities {
  constructor(
    public id_sertifikat: string,
    public file_attachment: File | null
  ) {}
}

export class ECertificateQueryGetWorkflowEntities {
  constructor(public email: string) {}
}

export class EcertificateWorkflowDetail {
  constructor(
    public id: number,
    public id_workflow: string,
    public id_user: string,
    public id_jabatan: string,
    public max_service_time: string,
    public uploaded_file: string,
    public created_at: string,
    public updated_at: string,
    public status_delete: string,
    public nama_workflow: string,
    public nama: string,
    public email: string,
    public role: string,
    public unit_kerja: string
  ) {}
}
export class ECertificateCreateWorkflowSpecialEntities {
  constructor(
    public lang: string | null,
    public no_order: string,
    public kode_pendukung: string,
    public skema_data: string,
    public id_skema_data: number,
    public drafter_email: string,
    public customer_email: string,
    public customer: string,
    public customer_alamat: string,
    public status_sub_template: number | 0,
    public id_sub_template?: string | "",
    public metode?: string | 0,
    public status_integrasi?: number | 0,
    public id_integrasi?: any,
    public aplikasi_integrasi?: string | null,
    public reviewer_email?: string,
    public approver_email?: string,
    public id_workflow?: number,
    public key_value?: any,
    public value?: any,
    public column?: any
  ) {}
}
export class ECertificateCreateAllEntities {
  constructor(
    public lang: string | null,
    public no_order: string,
    public kode_pendukung: string,
    public skema_data: string,
    public id_skema_data: number,
    public drafter_email: string,
    public customer_email: string,
    public customer: string,
    public customer_alamat: string,
    public status_sub_template: number | 0,
    public id_sub_template?: string | "",
    public metode?: string | 0,
    public status_integrasi?: number | 0,
    public id_integrasi?: any,
    public aplikasi_integrasi?: string | null,
    public reviewer_email?: string,
    public approver_email?: string,
    public id_workflow?: number,
    public key_value?: any,
    public value?: any,
    public column?: any
  ) {}
}
