import 'dotenv/config'; // must stay first, so .env is loaded before anything reads it
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 1510);
}
void bootstrap();
