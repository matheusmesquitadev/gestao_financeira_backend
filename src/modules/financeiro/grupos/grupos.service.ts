import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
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

  // Método antigo - manter por compatibilidade, mas será removido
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

  // NOVO: Método seguro que filtra por usuário
  async findAllByUser(userId: number) {
    return this.prisma.grupo.findMany({
      where: {
        OR: [
          { proprietarioId: userId }, // Grupos que o usuário criou
          {
            membros: {
              some: { usuarioId: userId } // Grupos que o usuário participa
            }
          }
        ]
      },
      include: {
        proprietario: true,
        membros: {
          include: {
            usuario: true,
          },
        },
      },
      orderBy: {
        criadoEm: 'desc'
      }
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

  // NOVO: Método seguro que verifica propriedade
  async findOneByUser(id: number, userId: number) {
    const grupo = await this.prisma.grupo.findUnique({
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

    if (!grupo) {
      throw new NotFoundException('Grupo não encontrado');
    }

    // Verificar se o usuário tem acesso ao grupo
    const isOwner = grupo.proprietarioId === userId;
    const isMember = grupo.membros.some(m => m.usuarioId === userId);

    if (!isOwner && !isMember) {
      throw new ForbiddenException('Acesso negado ao grupo');
    }

    return grupo;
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

  // NOVO: Método seguro que verifica propriedade antes de atualizar
  async updateByUser(id: number, updateGrupoDto: UpdateGrupoDto, userId: number) {
    // Primeiro verificar se o usuário é o proprietário
    const grupo = await this.findOne(id);
    if (grupo.proprietarioId !== userId) {
      throw new ForbiddenException('Apenas o proprietário pode editar o grupo');
    }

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

  // NOVO: Método seguro que verifica propriedade antes de deletar
  async removeByUser(id: number, userId: number) {
    // Primeiro verificar se o usuário é o proprietário
    const grupo = await this.findOne(id);
    if (grupo.proprietarioId !== userId) {
      throw new ForbiddenException('Apenas o proprietário pode deletar o grupo');
    }

    return this.prisma.grupo.delete({
      where: { id },
    });
  }

  async addMembro(grupoId: number, usuarioId: number) {
    return this.prisma.membroGrupo.create({
      data: {
        grupoId,
        usuarioId,
      },
      include: {
        usuario: true,
      },
    });
  }

  // NOVO: Método seguro que verifica se o usuário é proprietário antes de adicionar membro
  async addMembroByUser(grupoId: number, usuarioId: number, userId: number) {
    // Verificar se o usuário é proprietário do grupo
    const grupo = await this.findOne(grupoId);
    if (grupo.proprietarioId !== userId) {
      throw new ForbiddenException('Apenas o proprietário pode adicionar membros');
    }

    return this.prisma.membroGrupo.create({
      data: {
        grupoId,
        usuarioId,
      },
      include: {
        usuario: true,
      },
    });
  }

  async removeMembro(grupoId: number, usuarioId: number) {
    return this.prisma.membroGrupo.delete({
      where: {
        grupoId_usuarioId: {
          grupoId,
          usuarioId,
        },
      },
    });
  }

  // NOVO: Método seguro que verifica propriedade antes de remover membro
  async removeMembroByUser(grupoId: number, usuarioId: number, userId: number) {
    // Verificar se o usuário é proprietário do grupo
    const grupo = await this.findOne(grupoId);
    if (grupo.proprietarioId !== userId) {
      throw new ForbiddenException('Apenas o proprietário pode remover membros');
    }

    return this.prisma.membroGrupo.delete({
      where: {
        grupoId_usuarioId: {
          grupoId,
          usuarioId,
        },
      },
    });
  }

  async getMembrosByGrupo(grupoId: number) {
    return this.prisma.membroGrupo.findMany({
      where: { grupoId },
      include: { usuario: true },
    });
  }

  // NOVO: Método seguro que verifica acesso antes de listar membros
  async getMembrosByGrupoByUser(grupoId: number, userId: number) {
    // Primeiro verificar se o usuário tem acesso ao grupo
    await this.findOneByUser(grupoId, userId);

    return this.prisma.membroGrupo.findMany({
      where: { grupoId },
      include: { usuario: true },
    });
  }
}
