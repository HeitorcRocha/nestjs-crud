import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validação global com class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuração do Swagger (Tarefa 4)
  const config = new DocumentBuilder()
    .setTitle('CMP2305 - API RESTful')
    .setDescription(
      'API para gerenciamento de Usuários, Perfis e Endereços - Prova N1',
    )
    .setVersion('1.0')
    .addTag('profiles', 'Operações de Perfil')
    .addTag('users', 'Operações de Usuário')
    .addTag('addresses', 'Operações de Endereço')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
  console.log('🚀 Aplicação rodando em: http://localhost:3000');
  console.log('📄 Swagger disponível em: http://localhost:3000/api/docs');
}
bootstrap();
