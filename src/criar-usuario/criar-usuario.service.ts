import { Injectable } from '@nestjs/common';
import { CreateCriarUsuarioDto } from './dto/create-criar-usuario.dto';
import { UpdateCriarUsuarioDto } from './dto/update-criar-usuario.dto';

@Injectable()
export class CriarUsuarioService {
  create(createCriarUsuarioDto: CreateCriarUsuarioDto) {
    return 'This action adds a new criarUsuario';
  }

  findAll() {
    return `This action returns all criarUsuario`;
  }

  findOne(id: number) {
    return `This action returns a #${id} criarUsuario`;
  }

  update(id: number, updateCriarUsuarioDto: UpdateCriarUsuarioDto) {
    return `This action updates a #${id} criarUsuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} criarUsuario`;
  }
}
