import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import type { AuthedRequest } from '../auth/authed-request';
import { Role } from '../generated/prisma/enums';
import { OrdersService } from './orders.service';

@Controller('vendor/orders')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.VENDOR)
export class VendorOrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  list(@Req() req: AuthedRequest) {
    return this.orders.vendorList(req.user.id);
  }

  @Patch(':id/ready')
  ready(@Req() req: AuthedRequest, @Param('id', ParseIntPipe) id: number) {
    return this.orders.markReady(req.user.id, id);
  }
}