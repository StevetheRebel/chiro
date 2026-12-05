import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import type { AuthedRequest } from '../auth/authed-request';
import { Role } from '../generated/prisma/enums';
import { CheckoutService } from './checkout.service';
import { CheckoutDto } from './dto/checkout.dto';

@Controller('checkout')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.CONSUMER)
export class CheckoutController {
  constructor(private readonly checkout: CheckoutService) {}

  @Post()
  create(@Req() req: AuthedRequest, @Body() dto: CheckoutDto) {
    return this.checkout.checkout(req.user.id, dto);
  }

  @Get()
  list(@Req() req: AuthedRequest) {
    return this.checkout.list(req.user.id);
  }

  @Get(':id')
  one(@Req() req: AuthedRequest, @Param('id', ParseIntPipe) id: number) {
    return this.checkout.findOne(req.user.id, id);
  }
}