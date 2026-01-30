import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { GruposService } from './grupos.service';
import { CreateGrupoDto } from './dto/create-grupo.dto';
import { UpdateGrupoDto } from './dto/update-grupo.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt.guards';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';

@Controller('grupos')
@UseGuards(JwtAuthGuard)
export class GruposController {
  constructor(private readonly gruposService: GruposService) {}

  @Post()
  create(@Body() createGrupoDto: CreateGrupoDto, @CurrentUser() user: any) {
    return this.gruposService.create({ ...createGrupoDto, proprietarioId: user.id });
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.gruposService.findAllByUser(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.gruposService.findOneByUser(+id, user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGrupoDto: UpdateGrupoDto, @CurrentUser() user: any) {
    return this.gruposService.updateByUser(+id, updateGrupoDto, user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.gruposService.removeByUser(+id, user.id);
  }

  @Post(':id/membros')
  addMembro(@Param('id') id: string, @Body() body: { usuarioId: number }, @CurrentUser() user: any) {
    return this.gruposService.addMembroByUser(+id, body.usuarioId, user.id);
  }

  @Delete(':id/membros/:usuarioId')
  removeMembro(@Param('id') id: string, @Param('usuarioId') usuarioId: string, @CurrentUser() user: any) {
    return this.gruposService.removeMembroByUser(+id, +usuarioId, user.id);
  }

  @Get(':id/membros')
  getMembrosByGrupo(@Param('id') id: string, @CurrentUser() user: any) {
    return this.gruposService.getMembrosByGrupoByUser(+id, user.id);
  }
}
