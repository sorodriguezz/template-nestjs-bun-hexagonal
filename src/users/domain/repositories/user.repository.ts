import { User } from "../entities/user";

export type CreateUserData = {
  email: string;
  name: string;
};

export interface UserRepository {
  create(data: CreateUserData): Promise<User>;
}
