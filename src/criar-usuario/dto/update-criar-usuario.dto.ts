import { PartialType } from '@nestjs/mapped-types';
import { CreateCriarUsuarioDto } from './create-criar-usuario.dto';

export class UpdateCriarUsuarioDto extends PartialType(CreateCriarUsuarioDto) {}
