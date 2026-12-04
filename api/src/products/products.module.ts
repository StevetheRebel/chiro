import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { VendorProductsController } from './vendor-products.controller';

@Module({
  controllers: [VendorProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
