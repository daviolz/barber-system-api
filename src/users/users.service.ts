import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { clients, users, barbers } from 'drizzle/schema';
import {db} from '../database/client';
import { CreateUserDto } from './dto/create-user.dto';
import * as argon2 from 'argon2';
import { eq } from 'drizzle-orm';

@Injectable()
export class UsersService{
    async loginUser(data:CreateUserDto){
        console.log(data) 

        const user = await db.query.users.findFirst({
        where: (u) => eq(u.email, data.email),
        });

        if (!user) {
            throw new BadRequestException('Email ou senha incorretos');
        }
        
        const passwordMatch = await argon2.verify(user.password, data.password);
        if (!passwordMatch) {
            throw new BadRequestException('Email ou senha incorretos');
        }
        
        return {
            id: user.id,
            email: user.email.trim().toLowerCase(),
            name: user.name,
            role: user.role
        };
    }
}
