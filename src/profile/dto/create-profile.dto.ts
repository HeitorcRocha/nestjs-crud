import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({
    description: 'Nome do perfil',
    example: 'ADMIN',
  })
  @IsString({ message: 'O nome deve ser uma string' })
  @IsNotEmpty({ message: 'O nome não pode ser vazio' })
  @MinLength(2, { message: 'O nome deve ter pelo menos 2 caracteres' })
  name: string;
}
