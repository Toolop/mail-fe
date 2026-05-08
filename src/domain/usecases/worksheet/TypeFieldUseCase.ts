import { ResponseEntities } from "../../entities/global/ResponseEntities";
import { TypeFieldRepository } from "../../interfaces/worksheet/TypeFieldRepository";

export class TypeFieldUseCase {
  constructor(private typeFieldRepository: TypeFieldRepository) {}

  async getDataTypeField(): Promise<ResponseEntities> {
    return this.typeFieldRepository.getData();
  }
}
