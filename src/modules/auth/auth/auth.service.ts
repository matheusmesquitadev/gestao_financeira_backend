// src/modules/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, senha: string) {
    // 1. Buscar usuário
    const usuario = await this.prisma.usuario.findUnique({
      where: { email },
    });

    if (!usuario) {
      throw new UnauthorizedException('Email ou senha incorretos');
    } // sei que lá

    // 2. Comparar senhas
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      throw new UnauthorizedException('Email ou senha incorretos');
    }

    // 3. Gerar JWT Token
    const payload = { sub: usuario.id, email: usuario.email };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
      },
    };
  }

  async validateUser(id: number) {
    return this.prisma.usuario.findUnique({
      where: { id },
      select: { id: true, nome: true, email: true },
    });
  }
}
//     const payload = { sub: usuario.id, email: usuario.email };
//     const access_token = this.jwtService.sign(payload);

//     return {
//       access_token,
//       usuario: {
//         id: usuario.id,
//         nome: usuario.nome,
//         email: usuario.email,
//       },
//     };
//   }

//   async validateUser(id: number) {
//     return this.prisma.usuario.findUnique({
//       where: { id },
//       select: { id: true, nome: true, email: true },
//     });
//   }
// }