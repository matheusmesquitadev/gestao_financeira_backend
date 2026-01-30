import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GruposService } from './grupos.service';
import { CreateGrupoDto } from './dto/create-grupo.dto';
import { UpdateGrupoDto } from './dto/update-grupo.dto';

@Controller('grupos')
export class GruposController {
  constructor(private readonly gruposService: GruposService) {}

  @Post()
  create(@Body() createGrupoDto: CreateGrupoDto) {
    return this.gruposService.create(createGrupoDto);
  }

  @Get()
  findAll() {
    return this.gruposService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gruposService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGrupoDto: UpdateGrupoDto) {
    return this.gruposService.update(+id, updateGrupoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gruposService.remove(+id);
  }

  @Post(':id/membros')
  addMembro(@Param('id') id: string, @Body() body: { usuarioId: number }) {
    return this.gruposService.addMembro(+id, body.usuarioId);
  }

  @Delete(':id/membros/:usuarioId')
  removeMembro(@Param('id') id: string, @Param('usuarioId') usuarioId: string) {
    return this.gruposService.removeMembro(+id, +usuarioId);
  }

  @Get(':id/membros')
  getMembrosByGrupo(@Param('id') id: string) {
    return this.gruposService.getMembrosByGrupo(+id);
  }
}
