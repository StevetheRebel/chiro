import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import type { AuthedRequest } from '../auth/authed-request';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '../generated/prisma/enums';
import { ApplyVendorDto } from './dto/apply-vendor.dto';
import { VendorsService } from './vendors.service';

@Controller('vendors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  // A buyer applies. VENDOR is allowed through so that a second application
  // gets "you already have one" (409), not a bare 403.
  @Post()
  @Roles(Role.CONSUMER, Role.VENDOR)
  apply(@Req() req: AuthedRequest, @Body() dto: ApplyVendorDto) {
    return this.vendorsService.apply(req.user.id, dto);
  }

  @Get('me')
  @Roles(Role.VENDOR)
  mine(@Req() req: AuthedRequest) {
    return this.vendorsService.mine(req.user.id);
  }
}
