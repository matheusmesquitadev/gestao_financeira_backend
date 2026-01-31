import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { MetasService } from './metas.service';
import { CreateMetaDto } from './dto/create-meta.dto';
import { UpdateMetaDto } from './dto/update-meta.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt.guards';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';

@Controller('metas')
@UseGuards(JwtAuthGuard)
export class MetasController {
  constructor(private readonly metasService: MetasService) {}

  @Post()
  create(@Body() createMetaDto: CreateMetaDto, @CurrentUser() user: any) {
    return this.metasService.create({ ...createMetaDto, usuarioId: user.id });
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.metasService.findAllByUser(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.metasService.findOneByUser(+id, user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMetaDto: UpdateMetaDto, @CurrentUser() user: any) {
    return this.metasService.updateByUser(+id, updateMetaDto, user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.metasService.removeByUser(+id, user.id);
  }
}
