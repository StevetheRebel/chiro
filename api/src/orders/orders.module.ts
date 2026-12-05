import { Module } from '@nestjs/common';
import { AdminOrdersController } from './admin-orders.controller';
import { OrdersService } from './orders.service';
import { RiderDeliveriesController } from './rider-deliveries.controller';
import { VendorOrdersController } from './vendor-orders.controller';

@Module({
  controllers: [
    AdminOrdersController,
    VendorOrdersController,
    RiderDeliveriesController,
  ],
  providers: [OrdersService],
})
export class OrdersModule {}