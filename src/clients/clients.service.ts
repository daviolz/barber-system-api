import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { clients, users } from 'drizzle/schema';
import {db} from '../database/client';
import { CreateClientDto } from './dto/create-client.dto';
import * as argon2 from 'argon2';
import { eq } from 'drizzle-orm';

@Injectable()
export class ClientsService {
    async registerClient(data:CreateClientDto){
        console.log(data)
        return await db.transaction(async (tx) => {
            const hashedPassword = await argon2.hash(data.password);
            const existingUser = await tx.query.users.findFirst({
            where: (u) => eq(u.email, data.email),
            });
            
        if (existingUser) {
            throw new BadRequestException('Email já cadastrado');
        }
            const [newUser] = await tx.insert(users).values({ 
                email: data.email.trim().toLowerCase(),
                name: data.name,
                password: hashedPassword,
                role: 'client'
            }).returning()
            const [newClient] = await tx.insert(clients).values({ 
                userId: newUser?.id,
                phone: data.phone,
                birthDate: data.birthDate 
            }).returning() 
            return {
                message: 'Cliente registrado com sucesso'
            }
        }) 
        }
}