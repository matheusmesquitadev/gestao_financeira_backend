import { Module } from '@nestjs/common';
import { CriarUsuarioService } from './criar-usuario.service';
import { CriarUsuarioController } from './criar-usuario.controller';

@Module({
  controllers: [CriarUsuarioController],
  providers: [CriarUsuarioService],
})
export class CriarUsuarioModule {}
