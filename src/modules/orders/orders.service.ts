import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductsService } from '../products/products.service';

@Injectable()
export class OrdersService {
  constructor(private readonly productsService: ProductsService) {}

  createOrder(productId: number) {
    const product = this.productsService.findOne(productId);
    if (!product) throw new NotFoundException('Product not found');

    return {
      orderId: 1001,
      productId: product.id,
      productName: product.name,
      price: product.price,
    };
  }
}
