import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';

@Injectable()
export class CategoriasService {
  constructor(private readonly prisma: PrismaService) {}

  // Cria categoria pessoal (se não informar grupoId) ou de grupo (se informar grupoId)
  async create(createCategoriaDto: CreateCategoriaDto, userId?: number) {
    const data: any = { ...createCategoriaDto };
    if (!data.grupoId) {
      // Categoria pessoal: vincular ao usuário
      data.usuarioId = userId ?? data.usuarioId ?? null;
    }

    return this.prisma.categoria.create({
      data,
    });
  }

  // Retorna categorias visíveis para o usuário: pessoais ou do(s) grupo(s) que ele participa
  async findAllByUser(userId: number) {
    // Buscar IDs dos grupos que o usuário participa
    const grupos = await this.prisma.membroGrupo.findMany({
      where: { usuarioId: userId },
      select: { grupoId: true },
    });
    const grupoIds = grupos.map(g => g.grupoId);

    return this.prisma.categoria.findMany({
      where: {
        OR: [
          { usuarioId: userId },
          { grupoId: { in: grupoIds } },
        ],
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.categoria.findUnique({
      where: { id },
    });
  }

  async findOneByUser(id: number, userId: number) {
    const categoria = await this.prisma.categoria.findUnique({
      where: { id },
      include: { grupo: { include: { membros: true } } },
    });

    if (!categoria) {
      throw new NotFoundException('Categoria não encontrada');
    }

    const isOwner = categoria.usuarioId === userId;
    const isGroupMember = !!categoria.grupo && categoria.grupo.membros.some(m => m.usuarioId === userId);

    if (!isOwner && !isGroupMember) {
      throw new ForbiddenException('Acesso negado à categoria');
    }

    return categoria;
  }

  async update(id: number, updateCategoriaDto: UpdateCategoriaDto) {
    return this.prisma.categoria.update({
      where: { id },
      data: updateCategoriaDto,
    });
  }

  async updateByUser(id: number, updateCategoriaDto: UpdateCategoriaDto, userId: number) {
    // Verifica permissão
    await this.findOneByUser(id, userId);

    return this.prisma.categoria.update({
      where: { id },
      data: updateCategoriaDto,
    });
  }

  async remove(id: number) {
    return this.prisma.categoria.delete({
      where: { id },
    });
  }

  async removeByUser(id: number, userId: number) {
    await this.findOneByUser(id, userId);

    return this.prisma.categoria.delete({
      where: { id },
    });
  }
}
