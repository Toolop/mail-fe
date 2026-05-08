export interface StatusEntities {
  id: number;
  name: string;
  module: string;
  color: string;
  textColor?: string | null;
  sort: number | null;
  active: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canApprove: boolean;
  canDelete: boolean;
  closed: boolean;
}

export interface StatusCreateUpdateEntities {
  name: string;
  module: string;
  color: string;
  textColor?: string | null;
  sort: number | null;
  active: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canApprove: boolean;
  canDelete: boolean;
  closed: boolean;
}

export enum StatusModule {
  Order = "order",
  Data = "data",
  Approval = "approval",
}