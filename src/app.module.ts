import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CriarUsuarioModule } from './criar-usuario/criar-usuario.module';

@Module({
  imports: [CriarUsuarioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
