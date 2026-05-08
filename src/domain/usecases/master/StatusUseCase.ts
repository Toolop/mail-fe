import { StatusRepository } from "../../interfaces/master/StatusRepository";

export class StatusUseCase {
  constructor(private repository: StatusRepository) {}

  async getStatusUseCase(module?: string) {
    return await this.repository.getData(module);
  }

  async getStatusById(id: number) {
    return await this.repository.getById(id);
  }
}