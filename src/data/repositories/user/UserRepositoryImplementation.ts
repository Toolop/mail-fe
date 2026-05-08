import {
  ResponseEntities,
  ResponseEntitiesDetail,
} from "../../../domain/entities/global/ResponseEntities";
import {
  UserCreateEntities,
  UserQueryEntities,
  UserUpdateEntities,
} from "../../../domain/entities/user/UserEntities";
import { UserRepository } from "../../../domain/interfaces/user/UserRepository";
import { ApiService } from "../../../config/api/api";
import { RoleUserDetailEntities } from "../../../domain/entities/user/RoleUserEntities";

export class UserRepositoryImpl implements UserRepository {
  token = localStorage.getItem("token");
  config = {
    headers: { Authorization: `Bearer ${this.token}` },
  };

  async getData(query: UserQueryEntities): Promise<ResponseEntities> {
    const response = await ApiService.get(
      `/users?search=${query.search}&page=${query.page}&limit=${query.limit}`,
      this.config
    );
    return response.data as ResponseEntities;
  }

  async getDetailUser(): Promise<ResponseEntitiesDetail> {
    const response = await ApiService.get(`/user`, this.config);

    const roles = response.data.data.roleUser || []; // Ensure it's at least an empty array

    const rolesPermissions = await Promise.all(
      roles.map(async (role: RoleUserDetailEntities) => {
        const permissionsResponse = await ApiService.get(
          `/rolesidebars?detailed=true&view=true&roleId=${role.Role.id}`,
          this.config
        );

        return {
          ...role,
          rRoleSiderbar: permissionsResponse.data.data,
        };
      })
    );

    const data = {
      ...response.data,
      data: {
        ...response.data.data,
        roleUser: rolesPermissions,
      },
    };

    return data;
  }

  async postData(data: UserCreateEntities): Promise<ResponseEntities> {
    const response = await ApiService.post("/users", data, this.config);
    return response.data as ResponseEntities;
  }

  async updateData(
    id: number,
    data: UserUpdateEntities
  ): Promise<ResponseEntities> {
    const response = await ApiService.put(`/users/${id}`, data, this.config);
    return response.data as ResponseEntities;
  }

  async updateStatusData(id: number, data: number): Promise<ResponseEntities> {
    const response = await ApiService.put(
      `/users/${id}`,
      { status: data },
      this.config
    );
    return response.data as ResponseEntities;
  }

  async deleteData(id: number): Promise<ResponseEntities> {
    const response = await ApiService.delete(`/users/${id}`, this.config);
    return response.data as ResponseEntities;
  }
}
