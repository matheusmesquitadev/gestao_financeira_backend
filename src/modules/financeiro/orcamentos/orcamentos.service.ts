import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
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

  // Método antigo - manter por compatibilidade, mas será removido
  async findAll() {
    return this.prisma.orcamento.findMany({
      include: {
        categoria: true,
        usuario: true,
        grupo: true,
      },
    });
  }

  // NOVO: Método seguro que filtra por usuário
  async findAllByUser(userId: number) {
    return this.prisma.orcamento.findMany({
      where: {
        OR: [
          { usuarioId: userId }, // Orçamentos pessoais do usuário
          {
            grupo: {
              membros: {
                some: { usuarioId: userId } // Orçamentos dos grupos que o usuário participa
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
        ano: 'desc'
      }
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

  // NOVO: Método seguro que verifica propriedade
  async findOneByUser(id: number, userId: number) {
    const orcamento = await this.prisma.orcamento.findUnique({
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

    if (!orcamento) {
      throw new NotFoundException('Orçamento não encontrado');
    }

    // Verificar se o usuário tem acesso ao orçamento
    const isOwner = orcamento.usuarioId === userId;
    const isGroupMember = orcamento.grupo?.membros.some(m => m.usuarioId === userId);

    if (!isOwner && !isGroupMember) {
      throw new ForbiddenException('Acesso negado ao orçamento');
    }

    return orcamento;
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

  // NOVO: Método seguro que verifica propriedade antes de atualizar
  async updateByUser(id: number, updateOrcamentoDto: UpdateOrcamentoDto, userId: number) {
    // Primeiro verificar se o usuário tem acesso
    await this.findOneByUser(id, userId);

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

  // NOVO: Método seguro que verifica propriedade antes de deletar
  async removeByUser(id: number, userId: number) {
    // Primeiro verificar se o usuário tem acesso
    await this.findOneByUser(id, userId);

    return this.prisma.orcamento.delete({
      where: { id },
    });
  }
}
