import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CriarUsuarioService } from './criar-usuario.service';
import { CreateCriarUsuarioDto } from './dto/create-criar-usuario.dto';
import { UpdateCriarUsuarioDto } from './dto/update-criar-usuario.dto';

@ApiTags('criar-usuario')
@Controller('criar-usuario')
export class CriarUsuarioController {
  constructor(private readonly criarUsuarioService: CriarUsuarioService) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo usuário' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  create(@Body() createCriarUsuarioDto: CreateCriarUsuarioDto) {
    return this.criarUsuarioService.create(createCriarUsuarioDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os usuários' })
  @ApiResponse({ status: 200, description: 'Lista de usuários' })
  findAll() {
    return this.criarUsuarioService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar usuário por ID' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  findOne(@Param('id') id: string) {
    return this.criarUsuarioService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar usuário' })
  @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  update(@Param('id') id: string, @Body() updateCriarUsuarioDto: UpdateCriarUsuarioDto) {
    return this.criarUsuarioService.update(+id, updateCriarUsuarioDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar usuário' })
  @ApiResponse({ status: 200, description: 'Usuário deletado com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  remove(@Param('id') id: string) {
    return this.criarUsuarioService.remove(+id);
  }
}
