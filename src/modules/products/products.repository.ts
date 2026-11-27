import { Injectable } from '@nestjs/common';

export type Product = {
  id: number;
  name: string;
  price: number;
};

@Injectable()
export class ProductsRepository {
  private readonly products: Product[] = [
    { id: 1, name: 'Keyboard', price: 45 },
    { id: 2, name: 'Mouse', price: 20 },
  ];

  findById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
