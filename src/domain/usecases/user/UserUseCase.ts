import { ResponseEntities, ResponseEntitiesDetail } from "../../entities/global/ResponseEntities";
import {
  UserCreateEntities,
  UserQueryEntities,
  UserUpdateEntities,
} from "../../entities/user/UserEntities";
import { UserRepository } from "../../interfaces/user/UserRepository";

export class UserUseCase {
  constructor(private userRepository: UserRepository) { }

  async GetDataUser(query: UserQueryEntities): Promise<ResponseEntities> {
    return this.userRepository.getData(query);
  }

  async GetDetailUser(): Promise<ResponseEntitiesDetail> {
    return this.userRepository.getDetailUser();
  }
  async CreateUser(data: UserCreateEntities): Promise<ResponseEntities> {
    return this.userRepository.postData(data);
  }
  async UpdateUser(
    id: number | undefined,
    data: UserUpdateEntities
  ): Promise<ResponseEntities> {
    return this.userRepository.updateData(id, data);
  }

  async UpdateStatusUser(id: number, data: number): Promise<ResponseEntities> {
    return this.userRepository.updateStatusData(id, data);
  }
  async DeleteUser(id: number): Promise<ResponseEntities> {
    return this.userRepository.deleteData(id);
  }
}
