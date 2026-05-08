import { FieldValuesEntities } from "./FieldValuesEntities";
import { UserEntities } from "../user/UserEntities";
import { ReportEntities } from "./ReportEntities";
import { AttachmentEntities } from "./AttachmentEntities";
import { OrderEntities } from "../order/OrderEntities";
import { StatusEntities } from "../master/StatusEntities";

export class OnSubmitEntities {
  constructor(
    public id: number,
    public FieldValues: FieldValuesEntities[],
    public documentName: string,
    public noOrder: string,
    public User: UserEntities,
    public file: string | null,
    public Status: StatusEntities,
    public statusId: number | null,
    public isStandard: boolean | null,
    public isApproved: boolean,
    public userId: number,
    public menuId: number,
    public Report: ReportEntities[],
    public Attachment: AttachmentEntities[],
    public preview: string | null,
    public Order: OrderEntities | null
  ) {}
}

export const InspectionColumn = [{ header: "No Order", accessor: "noOrder" }];
