import { ResponseEntitiesDetail } from "../../../domain/entities/global/ResponseEntities";
import { ReportGenerateEntities } from "../../entities/worksheet/ReportEntities";

export interface ReportRepository {
  getReport(id: number): Promise<ResponseEntitiesDetail>;
  generateReport(id: number, data: ReportGenerateEntities): Promise<ResponseEntitiesDetail>;

}
