import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { AuthedRequest } from '../auth/authed-request';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PageQueryDto } from '../common/page-query.dto';
import { Role } from '../generated/prisma/enums';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';

@Controller('vendor/products')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.VENDOR)
export class VendorProductsController {
  constructor(private readonly products: ProductsService) {}

  @Post()
  create(@Req() req: AuthedRequest, @Body() dto: CreateProductDto) {
    return this.products.create(req.user.id, dto);
  }

  @Get()
  mine(@Req() req: AuthedRequest, @Query() query: PageQueryDto) {
    return this.products.mine(req.user.id, query);
  }

  @Patch(':id')
  update(
    @Req() req: AuthedRequest,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductDto,
  ) {
    return this.products.update(req.user.id, id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Req() req: AuthedRequest, @Param('id', ParseIntPipe) id: number) {
    return this.products.remove(req.user.id, id);
  }
}
