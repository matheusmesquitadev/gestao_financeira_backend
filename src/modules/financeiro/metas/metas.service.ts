import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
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

  // Método antigo - manter por compatibilidade, mas será removido
  async findAll() {
    return this.prisma.meta.findMany({
      include: {
        usuario: true,
        grupo: true,
      },
    });
  }

  // NOVO: Método seguro que filtra por usuário
  // async findAllByUser(userId: number) {
  //   return this.prisma.meta.findMany({
  //     where: {
  //       OR: [
  //         { usuarioId: userId }, // Metas pessoais do usuário
  //         {
  //           grupo: {
  //             membros: {
  //               some: { usuarioId: userId } // Metas dos grupos que o usuário participa
  //             }
  //           }
  //         }
  //       ]
  //     },
  //     include: {
  //       usuario: true,
  //       grupo: true,
  //     },
  //     orderBy: {
  //       criadaEm: 'desc'
  //     }
  //   });
  // }
  async findAllByUser(userId: number) {
  // Buscar IDs dos grupos que o usuário participa primeiro
  const gruposDoUsuario = await this.prisma.membroGrupo.findMany({
    where: { usuarioId: userId },
    select: { grupoId: true }
  });

  const grupoIds = gruposDoUsuario.map(g => g.grupoId);

  // Agora fazer uma query mais simples
  return this.prisma.meta.findMany({
    where: {
      OR: [
        { usuarioId: userId },
        { grupoId: { in: grupoIds } } // Muito mais rápido!
      ]
    },
    include: {
      usuario: true,
      grupo: true,
    },
    orderBy: {
      criadoEm: 'desc'
    }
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

  // NOVO: Método seguro que verifica propriedade
  async findOneByUser(id: number, userId: number) {
    const meta = await this.prisma.meta.findUnique({
      where: { id },
      include: {
        usuario: true,
        grupo: {
          include: {
            membros: true
          }
        },
      },
    });

    if (!meta) {
      throw new NotFoundException('Meta não encontrada');
    }

    // Verificar se o usuário tem acesso à meta
    const isOwner = meta.usuarioId === userId;
    const isGroupMember = meta.grupo?.membros.some(m => m.usuarioId === userId);

    if (!isOwner && !isGroupMember) {
      throw new ForbiddenException('Acesso negado à meta');
    }

    return meta;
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

  // NOVO: Método seguro que verifica propriedade antes de atualizar
  async updateByUser(id: number, updateMetaDto: UpdateMetaDto, userId: number) {
    // Primeiro verificar se o usuário tem acesso
    await this.findOneByUser(id, userId);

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

  // NOVO: Método seguro que verifica propriedade antes de deletar
  async removeByUser(id: number, userId: number) {
    // Primeiro verificar se o usuário tem acesso
    await this.findOneByUser(id, userId);

    return this.prisma.meta.delete({
      where: { id },
    });
  }
}
