import { ResponseEntitiesDetail } from "../../../domain/entities/global/ResponseEntities";
import { ReportGenerateEntities } from "../../../domain/entities/worksheet/ReportEntities";
import { ReportRepository } from "../../../domain/interfaces/worksheet/ReportRepository";
import { ApiService } from "../../../config/api/api";

export class ReportRepositoryImpl implements ReportRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getReport(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.post(`/reports/${id}`, this.config);
    return response.data as ResponseEntitiesDetail;
  }
  async generateReport(id: number, data: ReportGenerateEntities): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.post(`/reports/${id}`, data, this.config);
    return response.data as ResponseEntitiesDetail;
  }
}


