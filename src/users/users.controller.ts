import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto'; 

@Controller('users')

export class UsersController {
    constructor(private readonly usersService:UsersService) {}

    @Post('login')
    async login(@Body() createUserDto:CreateUserDto) {
    return await this.usersService.loginUser(createUserDto)
    }
}