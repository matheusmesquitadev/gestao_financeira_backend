import { Test, TestingModule } from '@nestjs/testing';
import { CriarUsuarioController } from './criar-usuario.controller';
import { CriarUsuarioService } from './criar-usuario.service';

describe('CriarUsuarioController', () => {
  let controller: CriarUsuarioController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CriarUsuarioController],
      providers: [CriarUsuarioService],
    }).compile();

    controller = module.get<CriarUsuarioController>(CriarUsuarioController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
