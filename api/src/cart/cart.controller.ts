import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import type { AuthedRequest } from '../auth/authed-request';
import { Role } from '../generated/prisma/enums';
import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

// Only buyers have a cart. The buyer is always taken from the token.
@Controller('cart')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.CONSUMER)
export class CartController {
  constructor(private readonly cart: CartService) {}

  @Get()
  get(@Req() req: AuthedRequest) {
    return this.cart.getCart(req.user.id);
  }

  @Post('items')
  add(@Req() req: AuthedRequest, @Body() dto: AddCartItemDto) {
    return this.cart.addItem(req.user.id, dto);
  }

  @Patch('items/:id')
  update(
    @Req() req: AuthedRequest,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cart.updateItem(req.user.id, id, dto);
  }

  @Delete('items/:id')
  remove(@Req() req: AuthedRequest, @Param('id', ParseIntPipe) id: number) {
    return this.cart.removeItem(req.user.id, id);
  }
}