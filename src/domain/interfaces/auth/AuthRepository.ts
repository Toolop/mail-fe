import { AuthEntities } from "../../../domain/entities/auth/AuthEntities";

export interface AuthRepository {
  login(email: string, password: string): Promise<AuthEntities>;
}
