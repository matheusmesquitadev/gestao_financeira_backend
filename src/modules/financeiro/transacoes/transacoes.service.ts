import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTransacoeDto } from './dto/create-transacoe.dto';
import { UpdateTransacoeDto } from './dto/update-transacoe.dto';

@Injectable()
export class TransacoesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTransacoeDto: CreateTransacoeDto) {
    return this.prisma.transacao.create({
      data: {
        ...createTransacoeDto,
        data: new Date(createTransacoeDto.data),
      },
    });
  }

  async findAll() {
    return this.prisma.transacao.findMany({
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.transacao.findUnique({
      where: { id },
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  async update(id: number, updateTransacoeDto: UpdateTransacoeDto) {
    const data: any = { ...updateTransacoeDto };
    if (updateTransacoeDto.data) {
      data.data = new Date(updateTransacoeDto.data);
    }
    return this.prisma.transacao.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.transacao.delete({
      where: { id },
    });
  }
}
