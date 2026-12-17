import { StandardSchemaValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { Env } from './config/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get<ConfigService<Env, true>>(ConfigService);
  app.enableShutdownHooks();
  app.enableCors({
    origin: config.get('WEB_ORIGIN', { infer: true }),
    credentials: true,
  });
  // adds a middleware and runs on every request before guards. reads raw cookie header and puts values on request.cookies as an object
  app.use(cookieParser());
  app.useGlobalPipes(new StandardSchemaValidationPipe());

  await app.listen(config.get('PORT', { infer: true }));
}
void bootstrap();
