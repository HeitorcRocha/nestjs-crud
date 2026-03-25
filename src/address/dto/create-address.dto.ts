import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsUUID,
  Matches,
  Min,
} from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({ description: 'Rua/Avenida', example: 'Rua das Flores' })
  @IsString({ message: 'A rua deve ser uma string' })
  @IsNotEmpty({ message: 'A rua não pode ser vazia' })
  street: string;

  @ApiProperty({ description: 'Número', example: 123 })
  @IsInt({ message: 'O número deve ser um inteiro' })
  @Min(1, { message: 'O número deve ser maior que 0' })
  number: number;

  @ApiProperty({ description: 'Cidade', example: 'Goiânia' })
  @IsString({ message: 'A cidade deve ser uma string' })
  @IsNotEmpty({ message: 'A cidade não pode ser vazia' })
  city: string;

  @ApiProperty({ description: 'Estado (sigla)', example: 'GO' })
  @IsString({ message: 'O estado deve ser uma string' })
  @IsNotEmpty({ message: 'O estado não pode ser vazio' })
  state: string;

  @ApiProperty({ description: 'CEP', example: '74000-000' })
  @IsString({ message: 'O CEP deve ser uma string' })
  @IsNotEmpty({ message: 'O CEP não pode ser vazio' })
  @Matches(/^\d{5}-?\d{3}$/, { message: 'Formato de CEP inválido (ex: 74000-000)' })
  zipCode: string;

  @ApiProperty({
    description: 'ID do usuário associado (UUID)',
    example: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  })
  @IsUUID('4', { message: 'O userId deve ser um UUID válido' })
  @IsNotEmpty({ message: 'O userId não pode ser vazio' })
  userId: string;
}
