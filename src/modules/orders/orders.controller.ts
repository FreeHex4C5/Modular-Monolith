import { Controller, Param, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post(':productId')
  create(@Param('productId') productId: string) {
    return this.ordersService.createOrder(Number(productId));
  }
}
