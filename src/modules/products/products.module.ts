import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { ProductsRepository } from './products.repository';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, ProductsRepository],
  // Other modules can use ProductsService, but not ProductsRepository.
  exports: [ProductsService],
})
export class ProductsModule {}
