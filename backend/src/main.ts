import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { DevLogger } from './logger/dev.logger';
import { TskvLogger } from './logger/tskv.logger';
import { JsonLogger } from './logger/json.logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.setGlobalPrefix('api/afisha');
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();

  app.useLogger(
    (() => {
      switch (process.env.LOGGER) {
        case 'json':
          return new JsonLogger();
        case 'tskv':
          return new TskvLogger();
        default:
          return new DevLogger();
      }
    })(),
  );

  await app.listen(3000);
}

bootstrap();
