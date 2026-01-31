import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { CategoriasModule } from './modules/financeiro/categorias/categorias.module';
import { DashboardModule } from './modules/financeiro/dashboard/dashboard.module';
import { GruposModule } from './modules/financeiro/grupos/grupos.module';
import { MetasModule } from './modules/financeiro/metas/metas.module';
import { TransacoesModule } from './modules/financeiro/transacoes/transacoes.module';
import { OrcamentosModule } from './modules/financeiro/orcamentos/orcamentos.module';


@Module({
  imports: [PrismaModule, UsuariosModule, AuthModule, CategoriasModule, DashboardModule, GruposModule, MetasModule, OrcamentosModule, TransacoesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
//teste em prod 
