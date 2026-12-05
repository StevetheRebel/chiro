import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { VendorProductsController } from './vendor-products.controller';

@Module({
  controllers: [ProductsController, VendorProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
