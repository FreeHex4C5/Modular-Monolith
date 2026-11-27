// BEFORE: repository is directly consumed by OrdersService.
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsRepository {
  findById(id: number) {
    if (id !== 1) return undefined;
    return { id: 1, name: 'Keyboard', price: 45 };
  }
}
