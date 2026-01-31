import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import 'dotenv/config';

let prismaInstance: any = null;

async function getPrismaClient() {
  if (!prismaInstance) {
    const { PrismaClient } = await import('@prisma/client');
    const { PrismaPg } = await import('@prisma/adapter-pg');
    
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL é obrigatório');
    }
    
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    
    prismaInstance = new PrismaClient({ adapter });
  }
  return prismaInstance;
}

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private prisma: any;

  async onModuleInit() {
    this.prisma = await getPrismaClient();
    await this.prisma.$connect();
  }

  async onModuleDestroy() {
    if (this.prisma) {
      await this.prisma.$disconnect();
    }
  }

  get usuario() {
    return this.prisma.usuario;
  }

  get categoria() {
    return this.prisma.categoria;
  }

  get transacao() {
    return this.prisma.transacao;
  }

  get orcamento() {
    return this.prisma.orcamento;
  }

  get meta() {
    return this.prisma.meta;
  }

  get grupo() {
    return this.prisma.grupo;
  }

  get membroGrupo() {
    return this.prisma.membroGrupo;
  }
}
