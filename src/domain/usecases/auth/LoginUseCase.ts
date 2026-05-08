import { AuthEntities } from "../../entities/auth/AuthEntities";
import { AuthRepository } from "../../interfaces/auth/AuthRepository";

export class LoginUseCase {
  constructor(private authRepository: AuthRepository) { }

  async execute(email: string, password: string): Promise<AuthEntities> {
    return this.authRepository.login(email, password);
  }
}
