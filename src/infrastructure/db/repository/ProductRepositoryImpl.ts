import type { Product } from "../../../core/entities/Product/Product.js";
import type { CreateProductDto } from "../../../core/repositories/ProductRepository/dto/createProduct.dto.js";
import type { ProductRepository } from "../../../core/repositories/ProductRepository/ProductRepository.js";
import { ProductMapper } from "../mappers/ProductMapper.js";

const orm = {
    products: {
        add: () => { },
        remove: () => { },
        findBy: () => { },
        update: () => { },
    }
}

export class ProductRepositoryImpl implements ProductRepository {
    add(dto: CreateProductDto): Product {
        const entityFromDb = orm.products.add(dto);

        return ProductMapper.toDomain(entityFromDb);
    }

    getAll(): Product[] {
        const entities = orm.products.findBy();
        return entities.map(ProductMapper.toDomain)
    }
}