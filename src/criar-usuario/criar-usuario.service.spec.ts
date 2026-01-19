import { Test, TestingModule } from '@nestjs/testing';
import { CriarUsuarioService } from './criar-usuario.service';

describe('CriarUsuarioService', () => {
  let service: CriarUsuarioService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CriarUsuarioService],
    }).compile();

    service = module.get<CriarUsuarioService>(CriarUsuarioService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
