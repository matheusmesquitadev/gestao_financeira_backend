import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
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
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  // Método antigo - manter por compatibilidade, mas será removido
  async findAll() {
    return this.prisma.transacao.findMany({
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  // NOVO: Método seguro que filtra por usuário
  async findAllByUser(userId: number) {
    return this.prisma.transacao.findMany({
      where: {
        OR: [
          { usuarioId: userId }, // Transações pessoais do usuário
          {
            grupo: {
              membros: {
                some: { usuarioId: userId } // Transações dos grupos que o usuário participa
              }
            }
          }
        ]
      },
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
      orderBy: {
        data: 'desc'
      }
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

  // NOVO: Método seguro que verifica propriedade
  async findOneByUser(id: number, userId: number) {
    const transaction = await this.prisma.transacao.findUnique({
      where: { id },
      include: {
        categoria: true,
        usuario: true,
        grupo: {
          include: {
            membros: true
          }
        },
      },
    });

    if (!transaction) {
      throw new NotFoundException('Transação não encontrada');
    }

    // Verificar se o usuário tem acesso à transação
    const isOwner = transaction.usuarioId === userId;
    const isGroupMember = transaction.grupo?.membros.some(m => m.usuarioId === userId);

    if (!isOwner && !isGroupMember) {
      throw new ForbiddenException('Acesso negado à transação');
    }

    return transaction;
  }

  async update(id: number, updateTransacoeDto: UpdateTransacoeDto) {
    const data: any = { ...updateTransacoeDto };
    if (updateTransacoeDto.data) {
      data.data = new Date(updateTransacoeDto.data);
    }
    return this.prisma.transacao.update({
      where: { id },
      data,
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  // NOVO: Método seguro que verifica propriedade antes de atualizar
  async updateByUser(id: number, updateTransacoeDto: UpdateTransacoeDto, userId: number) {
    // Primeiro verificar se o usuário tem acesso
    await this.findOneByUser(id, userId);

    const data: any = { ...updateTransacoeDto };
    if (updateTransacoeDto.data) {
      data.data = new Date(updateTransacoeDto.data);
    }

    return this.prisma.transacao.update({
      where: { id },
      data,
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.transacao.delete({
      where: { id },
    });
  }

  // NOVO: Método seguro que verifica propriedade antes de deletar
  async removeByUser(id: number, userId: number) {
    // Primeiro verificar se o usuário tem acesso
    await this.findOneByUser(id, userId);

    return this.prisma.transacao.delete({
      where: { id },
    });
  }
}
