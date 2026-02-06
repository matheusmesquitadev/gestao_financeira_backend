import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt.guards';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';

@Controller('categorias')
@UseGuards(JwtAuthGuard)
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Post()
  create(@Body() createCategoriaDto: CreateCategoriaDto, @CurrentUser() user: any) {
    return this.categoriasService.create(createCategoriaDto, user.id);
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.categoriasService.findAllByUser(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.categoriasService.findOneByUser(+id, user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCategoriaDto: UpdateCategoriaDto, @CurrentUser() user: any) {
    return this.categoriasService.updateByUser(+id, updateCategoriaDto, user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.categoriasService.removeByUser(+id, user.id);
  }
}
