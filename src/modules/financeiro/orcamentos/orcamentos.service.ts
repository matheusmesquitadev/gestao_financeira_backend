import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateOrcamentoDto } from './dto/create-orcamento.dto';
import { UpdateOrcamentoDto } from './dto/update-orcamento.dto';

@Injectable()
export class OrcamentosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOrcamentoDto: CreateOrcamentoDto) {
    return this.prisma.orcamento.create({
      data: createOrcamentoDto,
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  async findAll() {
    return this.prisma.orcamento.findMany({
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.orcamento.findUnique({
      where: { id },
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  async update(id: number, updateOrcamentoDto: UpdateOrcamentoDto) {
    return this.prisma.orcamento.update({
      where: { id },
      data: updateOrcamentoDto,
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.orcamento.delete({
      where: { id },
    });
  }
}
