import { Controller, Get, Query } from '@nestjs/common';
import { SearchProductsDto } from './dto/search-products.dto';
import { ProductsService } from './products.service';

// Public: no login needed to look around.
@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  search(@Query() query: SearchProductsDto) {
    return this.products.search(query);
  }
}
