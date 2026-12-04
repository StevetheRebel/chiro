import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '../generated/prisma/enums';
import { AssignRiderDto } from './dto/assign-rider.dto';
import { OrdersService } from './orders.service';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class AdminOrdersController {
  constructor(private readonly orders: OrdersService) {}

  // ?status=READY and/or ?unassigned=true
  @Get('orders')
  list(
    @Query('status') status?: string,
    @Query('unassigned') unassigned?: string,
  ) {
    return this.orders.adminList(status, unassigned);
  }

  @Get('orders/:id')
  one(@Param('id', ParseIntPipe) id: number) {
    return this.orders.adminOne(id);
  }

  @Patch('orders/:id/rider')
  assign(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AssignRiderDto,
  ) {
    return this.orders.assignRider(id, dto.riderId);
  }

  // For the "pick a rider" list on the admin screen.
  @Get('riders')
  riders() {
    return this.orders.listRiders();
  }
}