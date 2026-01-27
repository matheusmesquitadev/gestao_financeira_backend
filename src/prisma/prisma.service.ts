import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    const connectionString = process.env.DATABASE_URL;
    
    if (!connectionString) {
      throw new Error('DATABASE_URL não está definida');
    }

    const pool = new Pool({ 
      connectionString,
      max: 10,
    });
    
    const adapter = new PrismaPg(pool);
    
    super({ 
      adapter,
    });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('✅ Conectado ao banco de dados');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('❌ Desconectado do banco de dados');
  }
}