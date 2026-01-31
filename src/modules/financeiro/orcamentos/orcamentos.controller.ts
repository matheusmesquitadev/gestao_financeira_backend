import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { OrcamentosService } from './orcamentos.service';
import { CreateOrcamentoDto } from './dto/create-orcamento.dto';
import { UpdateOrcamentoDto } from './dto/update-orcamento.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt.guards';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';

@Controller('orcamentos')
@UseGuards(JwtAuthGuard)
export class OrcamentosController {
  constructor(private readonly orcamentosService: OrcamentosService) {}

  @Post()
  create(@Body() createOrcamentoDto: CreateOrcamentoDto, @CurrentUser() user: any) {
    return this.orcamentosService.create({ ...createOrcamentoDto, usuarioId: user.id });
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.orcamentosService.findAllByUser(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.orcamentosService.findOneByUser(+id, user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrcamentoDto: UpdateOrcamentoDto, @CurrentUser() user: any) {
    return this.orcamentosService.updateByUser(+id, updateOrcamentoDto, user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.orcamentosService.removeByUser(+id, user.id);
  }
}
