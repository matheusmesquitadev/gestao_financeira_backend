import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMetaDto } from './dto/create-meta.dto';
import { UpdateMetaDto } from './dto/update-meta.dto';

@Injectable()
export class MetasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createMetaDto: CreateMetaDto) {
    return this.prisma.meta.create({
      data: {
        ...createMetaDto,
        ...(createMetaDto.prazo && { prazo: new Date(createMetaDto.prazo) }),
      },
      include: {
        usuario: true,
        grupo: true,
      },
    });
  }

  async findAll() {
    return this.prisma.meta.findMany({
      include: {
        usuario: true,
        grupo: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.meta.findUnique({
      where: { id },
      include: {
        usuario: true,
        grupo: true,
      },
    });
  }

  async update(id: number, updateMetaDto: UpdateMetaDto) {
    const data: any = { ...updateMetaDto };
    if (updateMetaDto.prazo) {
      data.prazo = new Date(updateMetaDto.prazo);
    }
    return this.prisma.meta.update({
      where: { id },
      data,
      include: {
        usuario: true,
        grupo: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.meta.delete({
      where: { id },
    });
  }
}
