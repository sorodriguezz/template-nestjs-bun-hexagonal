import { Inject, Injectable } from "@nestjs/common";
import { CreateUserData, UserRepository } from "../domain/repositories/user.repository";
import { User } from "../domain/entities/user";
import { USER_REPOSITORY } from "../users.tokens";

@Injectable()
export class CreateUserService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly users: UserRepository
  ) {}

  async execute(data: CreateUserData): Promise<User> {
    return this.users.create(data);
  }
}
