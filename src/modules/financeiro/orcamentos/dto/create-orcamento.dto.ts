import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsInt, IsNotEmpty, Type } from 'class-validator';

export class CreateOrcamentoDto {
  @ApiProperty({ example: 500.00 })
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  valor: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  mes: number;

  @ApiProperty({ example: 2026 })
  @IsInt()
  @IsNotEmpty()
  ano: number;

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
