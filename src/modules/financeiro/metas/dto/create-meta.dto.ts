import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsInt, IsNotEmpty, IsBoolean, IsDateString, Type } from 'class-validator';

export class CreateMetaDto {
  @ApiProperty({ example: 'Economizar R$ 1000' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 1000.00 })
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  valorAlvo: number;

  @ApiProperty({ example: 0, required: false })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  valorAtual?: number;

  @ApiProperty({ example: '2026-12-31T23:59:59Z', required: false })
  @IsDateString()
  @IsOptional()
  prazo?: string;

  @ApiProperty({ example: false, required: false })
  @IsBoolean()
  @IsOptional()
  concluida?: boolean;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  usuarioId?: number;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  grupoId?: number;
}
