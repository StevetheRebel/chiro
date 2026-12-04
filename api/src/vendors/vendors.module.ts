import { Module } from '@nestjs/common';
import { AdminVendorsController } from './admin-vendors.controller';
import { VendorsController } from './vendors.controller';
import { VendorsService } from './vendors.service';

@Module({
  controllers: [VendorsController, AdminVendorsController],
  providers: [VendorsService],
})
export class VendorsModule {}
