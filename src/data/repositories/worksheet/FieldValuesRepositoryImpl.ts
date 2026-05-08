import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import {
  ExcelValuesCreateEntities,
  ExcelValuesUpdateEntities,
  FieldValuesCreateEntities,
  FieldValuesQueryEntities,
  FieldValuesUpdateEntities,
} from "../../../domain/entities/worksheet/FieldValuesEntities";
import { ApiService } from "../../../config/api/api";
import { FieldValuesRepository } from "../../../domain/interfaces/worksheet/FieldValuesRepository";

export class FieldValuesRepositoryImpl implements FieldValuesRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(query: FieldValuesQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/field-values?menuId=${query.menuId}&noOrder=${query.noOrder}&search=${query.search}&page=${query.page}&limit=${query.limit}`,
      this.config
    );
    return response.data as ResponseEntities;
  }
  async postData(
    data: FieldValuesCreateEntities[],
    noOrder: string,
    menuId: number
  ): Promise<ResponseEntitiesDetail> {
    const formData = new FormData();
    const jsonList = [];

    for (const fieldValue of data) {
      if (fieldValue.value && fieldValue.isFile) {
        formData.append(fieldValue.fieldId.toString(), fieldValue.value);
      } else {
        jsonList.push({
          fieldId: fieldValue.fieldId,
          value: fieldValue.value?.toString() ?? "",
        });
      }
    }

    // Append the JSON-encoded regular data
    formData.append("data", JSON.stringify(jsonList));

    const response = await ApiService.post(
      `/field-values/${noOrder}/${menuId}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data as ResponseEntities;
  }

  async editData(
    id: number,
    data: (FieldValuesCreateEntities | FieldValuesUpdateEntities)[]
  ): Promise<ResponseEntitiesDetail> {
    const formData = new FormData();
    const jsonList = [];

    for (const fieldValue of data) {
      if (fieldValue.value && fieldValue.isFile) {
        let fieldname = fieldValue.fieldId.toString();

        if ("id" in fieldValue && fieldValue.id !== null) {
          fieldname = `${fieldname} ${fieldValue.id}`;
        }

        formData.append(fieldname, fieldValue.value);
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let value: any = {
          fieldId: fieldValue.fieldId,
          value: fieldValue.value,
        };

        if ("id" in fieldValue && fieldValue.id !== null) {
          value = {
            id: fieldValue.id,
            ...value,
          };
        }

        jsonList.push(value);
      }
    }

    // Append the JSON-encoded regular data
    formData.append("data", JSON.stringify(jsonList));

    const response = await ApiService.put(`/field-values/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  }

  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(
      `/field-values/${id}`,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async excelPostData(
    data: ExcelValuesCreateEntities,
    noOrder: string,
    menuId: number
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.post(
      `/excel-values/${noOrder}/${menuId}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data as ResponseEntities;
  }

  async excelEditData(
    id: number,
    data: ExcelValuesUpdateEntities
  ): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.put(`/excel-values/${id}`, data, {
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  }
}
