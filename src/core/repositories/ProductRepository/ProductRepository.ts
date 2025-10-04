import type { Product } from '../../entities/Product/Product.js';
import type { CreateProductDto } from './dto/createProduct.dto.js';
import type { UpdateProductDto } from './dto/updateProduct.dto.js';

export interface ProductRepository {
    add(dto: CreateProductDto): Product;
    getById(id: string): Product;
    getByName(name: String): Product;
    getAll(): Product[];
    remove(id: string): void;
    update(dto: UpdateProductDto): Product;
}