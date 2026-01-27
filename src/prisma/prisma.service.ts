import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private client: any;

  async onModuleInit() {
    const { PrismaClient } = await import('@prisma/client');
    this.client = new PrismaClient();
    await this.client.$connect();
  }

  async onModuleDestroy() {
    await this.client?.$disconnect();
  }

  // Expor todos os modelos
  get usuario() {
    return this.client.usuario;
  }

  get grupo() {
    return this.client.grupo;
  }

  get meta() {
    return this.client.meta;
  }

  get orcamento() {
    return this.client.orcamento;
  }

  get transacao() {
    return this.client.transacao;
  }
}