import { AuthEntities } from "../../../domain/entities/auth/AuthEntities";
import { AuthRepository } from "../../../domain/interfaces/auth/AuthRepository";
import { ApiService } from "../../../config/api/api";
import { RoleUserDetailEntities } from "../../../domain/entities/user/RoleUserEntities";

export class AuthRepositoryImpl implements AuthRepository {
  async login(email: string, password: string): Promise<AuthEntities> {
    const loginResponse = await ApiService.post("/login", { email, password });
    const token = loginResponse.data.accessToken;
    localStorage.setItem("token", token);

    const config = {
      headers: { Authorization: `Bearer ${token}` },
    };
    const userResponse = await ApiService.get("/user", config);

    const roles = userResponse.data.data.roleUser || []; // Ensure it's at least an empty array

    const rolesPermissions = await Promise.all(
      roles.map(async (role: RoleUserDetailEntities) => {
        const permissionsResponse = await ApiService.get(
          `/rolesidebars?detailed=true&view=true&roleId=${role.Role.id}`,
          config
        );

        return {
          ...role,
          rRoleSiderbar: permissionsResponse.data.data,
        };
      })
    );

    const activeRole = rolesPermissions.length > 0 ? {
      ...rolesPermissions[0].Role,
      rRoleSiderbar: rolesPermissions[0].rRoleSiderbar
    } : null; // Safely access first role

    const authItem = {
      id: userResponse.data.data.id,
      name: userResponse.data.data.name,
      email: userResponse.data.data.email,
      npp: userResponse.data.data.npp,
      KODE_SUBPORTOFOLIO: userResponse.data.data.KODE_SUBPORTOFOLIO,
      orgId: userResponse.data.data.orgId,
      unitId: userResponse.data.data.unitId,
      unitKerja: userResponse.data.data.unitKerja,
      phoneNumber: userResponse.data.data.phoneNumber,
      signature: userResponse.data.data.signature,
      activeRole: activeRole,
      roles: rolesPermissions,
    } as AuthEntities;
    localStorage.setItem("auth", JSON.stringify(authItem));

    return authItem;
  }
}
