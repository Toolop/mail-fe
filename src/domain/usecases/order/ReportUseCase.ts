import { ResponseEntitiesDetail } from "../../entities/global/ResponseEntities";
import { ReportGenerateEntities } from "../../entities/worksheet/ReportEntities";
import { ReportRepository } from "../../interfaces/worksheet/ReportRepository";

export class ReportUseCase {
  constructor(private reportRepository: ReportRepository) { }

  async GetReport(id: number): Promise<ResponseEntitiesDetail> {
    return this.reportRepository.getReport(id);
  }


  async GenerateReport(id: number, data: ReportGenerateEntities): Promise<ResponseEntitiesDetail> {
    return this.reportRepository.generateReport(id, data);
  }
}
