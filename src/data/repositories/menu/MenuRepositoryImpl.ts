import { ApiService } from "../../../config/api/api";
import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import {
  MenuCreateEntities,
  MenuPatchTemplateEntities,
  MenuQueryEntities,
  MenuUpdateEntities,
} from "../../../domain/entities/menu/MenuEntities";
import { MenuRepository } from "../../../domain/interfaces/menu/MenuRepository";

export class MenuRepositoryImpl implements MenuRepository {
  token = localStorage.getItem("token");
  config = {
    headers: {
      Authorization: `Bearer ${this.token}`,
    },
  };

  async getDetailData(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.get(`/menu/${id}`);
    return response.data;
  }

  async getData(query: MenuQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/menu?jasa=${query.jasa}&search=${query.search}&page=${query.page}&limit=${query.limit}`
    );
    return response.data;
  }

  async postData(data: MenuCreateEntities): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.post("/menu", data);
    return response.data;
  }

  async updateData(
    id: number,
    data: MenuUpdateEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.put(`/menu/${id}`, data);
    return response.data;
  }

  async updateStatusData(
    id: number,
    data: number
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.put(
      `/menu/${id}`,
      { status: data },
      this.config
    );
    return response.data;
  }

  async deleteData(id: number): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.delete(`/menu/${id}`);
    return response.data;
  }

  async updateTemplateData(
    id: number | undefined,
    data: MenuPatchTemplateEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.patch(
      `/menu-template/${id}`,
      { file: data },
      {
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  }
}
