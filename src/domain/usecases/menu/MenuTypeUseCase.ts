import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { TypeMenuRepository } from "../../interfaces/menu/MenuTypeRepository";

export class TypeMenuUseCase {
  constructor(private userRepository: TypeMenuRepository) { }

  async getDataMenuType(): Promise<ResponseEntities> {
    return this.userRepository.getData();
  }
}
