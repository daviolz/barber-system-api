import {IsEmail,IsNotEmpty, IsString, MinLength} from 'class-validator';

export class CreateUserDto {
@IsEmail({}, { message: 'O e-mail informado é inválido' })
@IsNotEmpty({ message: 'O e-mail não pode estar vazio' })
email: string;

@IsString()
@MinLength(8, { message: 'A senha precisa ter no mínimo 8 caracteres' })
password: string;
}   