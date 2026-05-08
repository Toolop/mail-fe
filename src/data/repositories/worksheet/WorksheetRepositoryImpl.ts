import { ApiService } from "../../../config/api/api";
import { ResponseEntities } from "../../../domain/entities/global/ResponseEntities";
import {
  FieldCreateEntities,
  FieldQueryEntities,
  FieldUpdateEntities,
} from "../../../domain/entities/worksheet/WorksheetFieldEntities";
import { FieldRepository } from "../../../domain/interfaces/worksheet/WorsheetRepository";

export class FieldRepositoryImpl implements FieldRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(query: FieldQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/fields?search=${query.search}&page=${query.page}&limit=${query.limit}&menuId=${query.menuId}&hidden=${query.hidden}`,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async postData(
    data: FieldCreateEntities[],
    menuId: number
  ): Promise<ResponseEntities> {
    const response = await ApiService.post(
      `/fields/${menuId}`,
      data,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async updateData(
    id: number,
    data: FieldUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(`/fields/${id}`, data, this.config);
    return response.data as ResponseEntities;
  }

  async updateStatusData(id: number, data: number): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/fields/${id}`,
      { status: data },
      this.config
    );
    return response.data as ResponseEntities;
  }

  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/fields/${id}`, this.config);
    return response.data as ResponseEntities;
  }
}
