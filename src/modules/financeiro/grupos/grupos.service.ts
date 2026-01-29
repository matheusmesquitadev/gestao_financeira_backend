import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateGrupoDto } from './dto/create-grupo.dto';
import { UpdateGrupoDto } from './dto/update-grupo.dto';

@Injectable()
export class GruposService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createGrupoDto: CreateGrupoDto) {
    return this.prisma.grupo.create({
      data: createGrupoDto,
      include: {
        proprietario: true,
        membros: {
          include: {
            usuario: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.grupo.findMany({
      include: {
        proprietario: true,
        membros: {
          include: {
            usuario: true,
          },
        },
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.grupo.findUnique({
      where: { id },
      include: {
        proprietario: true,
        membros: {
          include: {
            usuario: true,
          },
        },
      },
    });
  }

  async update(id: number, updateGrupoDto: UpdateGrupoDto) {
    return this.prisma.grupo.update({
      where: { id },
      data: updateGrupoDto,
      include: {
        proprietario: true,
        membros: {
          include: {
            usuario: true,
          },
        },
      },
    });
  }

  async remove(id: number) {
    return this.prisma.grupo.delete({
      where: { id },
    });
  }
}
