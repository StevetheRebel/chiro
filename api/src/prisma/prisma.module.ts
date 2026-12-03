import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// Global: other modules can use PrismaService without importing this again.
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
