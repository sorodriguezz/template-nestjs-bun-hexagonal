import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CreateUserService } from "./application/create-user.service";
import { UsersController } from "./infrastructure/controllers/users.controller";
import { UserOrmEntity } from "./infrastructure/persistence/user.orm-entity";
import { TypeOrmUserRepository } from "./infrastructure/persistence/typeorm-user.repository";
import { USER_REPOSITORY } from "./users.tokens";

@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity])],
  controllers: [UsersController],
  providers: [
    CreateUserService,
    {
      provide: USER_REPOSITORY,
      useClass: TypeOrmUserRepository,
    },
  ],
})
export class UsersModule {}
