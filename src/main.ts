import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ========== CONFIGURAÇÃO CORS ==========
  app.enableCors({
    origin: [
      'http://localhost:5173',  // Vite dev local
      'http://localhost:3000',  // Outra porta local
      'http://localhost:3001',  // Outra porta local
      'https://relatorio-financeiro-ten.vercel.app', // Produção
      'https://gestao-financeira-react.vercel.app', // Produção frontend
      process.env.FRONTEND_URL, // Variável de ambiente
    ].filter(Boolean), // Remove valores undefined
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // ========== PREFIXO GLOBAL (OPCIONAL) ==========
  // Se suas rotas devem ter /api antes (ex: /api/usuarios)
  app.setGlobalPrefix('api');

  // ========== VALIDAÇÃO ==========
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // ========== SWAGGER ==========
  const config = new DocumentBuilder()
    .setTitle('Gestão Financeira API')
    .setDescription('API para gerenciar usuários e relatórios financeiros')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // Mudei de 'api' para 'api-docs' para não conflitar com o prefixo

  const port = process.env.PORT ?? 3001; // Mudança temporária para evitar conflito de porta
  await app.listen(port);
  console.log(`✅ Aplicação rodando na porta ${port}`);
  console.log(`📚 Documentação: http://localhost:${port}/api-docs`);
}

bootstrap().catch(error => {
  console.error('❌ Erro ao iniciar aplicação:', error);
  process.exit(1);
});
//pra producao