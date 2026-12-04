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
import { ListVendorsDto } from './dto/list-vendors.dto';
import { ReviewVendorDto } from './dto/review-vendor.dto';
import { VendorsService } from './vendors.service';

@Controller('admin/vendors')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class AdminVendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Get()
  list(@Query() query: ListVendorsDto) {
    return this.vendorsService.list(query);
  }

  @Patch(':id')
  review(@Param('id', ParseIntPipe) id: number, @Body() dto: ReviewVendorDto) {
    return this.vendorsService.review(id, dto);
  }
}
