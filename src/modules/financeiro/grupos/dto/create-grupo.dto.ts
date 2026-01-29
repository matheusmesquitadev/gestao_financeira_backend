import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, IsNotEmpty } from 'class-validator';

export class CreateGrupoDto {
  @ApiProperty({ example: 'Família Silva' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'Grupo para controlar gastos da família', required: false })
  @IsString()
  @IsOptional()
  descricao?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  proprietarioId: number;
}
