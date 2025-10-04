import type { createProductDto } from "../../repositories/ProductRepository/dto/createProduct.dto.js";
import type { ProductRepository } from "../../repositories/ProductRepository/ProductRepository.js";

export class ProductService {
    constructor(readonly productRepository: ProductRepository) { }

    async getAll() {
        return this.productRepository.getAll();
    }

    async getById(id: string) {
        return this.productRepository.getById(id);
    }

    async createNewProduct(dto: Omit<createProductDto, 'id'>) {
        // логика сложная
        return this.productRepository.add({
            id: Date.now().toString(),
            ...dto
        });
    }
}

// для изоляции слоев
// const productService = new ProductService(new SQLRepo());
// const productService = new ProductService(new MongoRepo());
