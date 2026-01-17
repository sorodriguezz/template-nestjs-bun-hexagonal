import { Body, Controller, Post } from "@nestjs/common";
import { CreateUserService } from "../../application/create-user.service";
import { User } from "../../domain/entities/user";
import { CreateUserDto } from "../dtos/create-user.dto";

@Controller("users")
export class UsersController {
  constructor(private readonly createUser: CreateUserService) {}

  @Post()
  async create(@Body() body: CreateUserDto): Promise<User> {
    return this.createUser.execute(body);
  }
}
