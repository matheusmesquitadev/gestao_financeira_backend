import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    // Criptografar a senha antes de salvar
    const senhaHash = await bcrypt.hash(createUsuarioDto.senha, 10);
    
    return this.prisma.usuario.create({
      data: {
        ...createUsuarioDto,
        senha: senhaHash, // Salva a senha criptografada
      },
      select: {
        id: true,
        nome: true,
        email: true,
        criadoEm: true,
      },
    });
  }

  findAll() {
    return this.prisma.usuario.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        criadoEm: true,
      },
    });
  }

  // Buscar por nome usando LIKE (contains do Prisma)
  async findByNome(nome: string) {
    return this.prisma.usuario.findMany({
      where: {
        nome: {
          contains: nome,
          mode: 'insensitive', // Case-insensitive
        },
      },
      select: {
        id: true,
        nome: true,
        email: true,
        criadoEm: true,
      },
    });
  }

  // Buscar por ID
  async findOne(id: number) {
    return this.prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        nome: true,
        email: true,
        criadoEm: true,
      },
    });
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    const data = { ...updateUsuarioDto };
    
    // Se houver senha nova, criptografa
    if (updateUsuarioDto.senha) {
      data.senha = await bcrypt.hash(updateUsuarioDto.senha, 10);
    }
    
    return this.prisma.usuario.update({
      where: { id },
      data,
      select: {
        id: true,
        nome: true,
        email: true,
        criadoEm: true,
      },
    });
  }

  remove(id: number) {
    return this.prisma.usuario.delete({
      where: { id },
      select: {
        id: true,
        nome: true,
        email: true,
      },
    });
  }
}
