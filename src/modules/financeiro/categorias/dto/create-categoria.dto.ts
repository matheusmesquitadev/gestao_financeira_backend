import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength, IsOptional, IsInt } from 'class-validator';

export class CreateCategoriaDto {
  @ApiProperty({ example: 'Alimentação' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100, { message: 'Nome não pode exceder 100 caracteres' })
  nome: string;

  @ApiProperty({ example: 'DESPESA', enum: ['RECEITA', 'DESPESA'] })
  @IsString()
  @IsNotEmpty()
  tipo: string; // RECEITA | DESPESA

  @ApiProperty({ example: '🍔', required: false })
  @IsString()
  @IsOptional()
  icone?: string;

  @ApiProperty({ example: '#FF5733', required: false })
  @IsString()
  @IsOptional()
  cor?: string;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  usuarioId?: number;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  grupoId?: number;
}
