import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    const product = this.productsService.findOne(Number(id));
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }
}
