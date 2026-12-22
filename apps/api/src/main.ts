
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.getHttpAdapter().get('/test', (req, res) => {
    res.json({
      status: 'ok',
      message: 'Rota de teste funcionando',
    });
  });

  await app.listen(3000);

  console.log('Ordrly API running on http://localhost:3000');
}

bootstrap();
