import { IsEmail, IsNotEmpty, Matches, IsString, MinLength, IsDateString,MaxLength } from 'class-validator';

export class CreateClientDto {
  @IsEmail({}, { message: 'O e-mail informado é inválido' })
  @IsNotEmpty({ message: 'O e-mail não pode estar vazio' })
  email: string;

  @IsString() 
  @MaxLength(100,{ message:'O nome precisa ter no maximo 100 caracteres'})
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  name: string;

  @IsString()
  @MinLength(8, { message: 'A senha precisa ter no mínimo 8 caracteres' })
  password: string;

 @Matches(/^\d{11}$/, {
  message: 'O telefone deve ter 11 dígitos numéricos',
})
phone: string;


  @IsDateString({}, { message: 'A data deve estar no formato (YYYY-MM-DD)' })
  @IsNotEmpty({ message: 'A data de nascimento é obrigatória' })
  birthDate: string;
}


