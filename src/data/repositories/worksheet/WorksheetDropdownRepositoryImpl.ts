import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import {
  WorksheetFieldDropdownQueryEntities,
  WorksheetFieldDropdownCreateEntities,
  WorksheetFieldDropdownUpdateEntities,
} from "../../../domain/entities/worksheet/WorksheetDropdown";
import { WorksheetDropdownRepository } from "../../../domain/interfaces/worksheet/WorksheetDropdownRepository";

export class WorksheetDropdownFieldRepositoryImpl
  implements WorksheetDropdownRepository
{
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(
    query: WorksheetFieldDropdownQueryEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/field-dropdowns?search=${query.search}&page=${query.page}&limit=${query.limit}&fieldId=${query.fieldId}`,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async postData(
    data: WorksheetFieldDropdownCreateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.post(
      "/field-dropdowns",
      data,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async updateData(
    id: number,
    data: WorksheetFieldDropdownUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/field-dropdowns/${id}`,
      data,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async updateStatusData(id: number, data: number): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/field-dropdowns/${id}`,
      { status: data },
      this.config
    );
    return response.data as ResponseEntities;
  }

  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(
      `/field-dropdowns/${id}`,
      this.config
    );
    return response.data as ResponseEntities;
  }
}
