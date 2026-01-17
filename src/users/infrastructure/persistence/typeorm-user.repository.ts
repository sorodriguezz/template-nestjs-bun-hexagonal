import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../../domain/entities/user";
import { CreateUserData, UserRepository } from "../../domain/repositories/user.repository";
import { UserOrmEntity } from "./user.orm-entity";

@Injectable()
export class TypeOrmUserRepository implements UserRepository {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly repository: Repository<UserOrmEntity>
  ) {}

  async create(data: CreateUserData): Promise<User> {
    const entity = this.repository.create({
      email: data.email,
      name: data.name,
    });
    const saved = await this.repository.save(entity);
    return new User(saved.id, saved.email, saved.name, saved.createdAt);
  }
}
