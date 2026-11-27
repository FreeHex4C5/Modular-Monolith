// BEFORE: Orders reaches into Products' internal repository.
import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';

@Injectable()
export class OrdersService {
  constructor(
    private readonly productsRepository: ProductsRepository,
  ) {}

  createOrder(productId: number) {
    const product = this.productsRepository.findById(productId);
    if (!product) throw new NotFoundException('Product not found');

    return {
      orderId: 1001,
      productId: product.id,
      productName: product.name,
      price: product.price,
    };
  }
}
