import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsInt, IsNotEmpty, IsDecimal, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTransacoeDto {
  @ApiProperty({ example: 'DESPESA', enum: ['RECEITA', 'DESPESA'] })
  @IsString()
  @IsNotEmpty()
  tipo: string;

  @ApiProperty({ example: 100.50 })
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  valor: number;

  @ApiProperty({ example: 'Compra de alimentos', required: false })
  @IsString()
  @IsOptional()
  descricao?: string;

  @ApiProperty({ example: '2026-01-29T10:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  data: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  categoriaId: number;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  usuarioId?: number;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  grupoId?: number;
}
