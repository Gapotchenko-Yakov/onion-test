import type { Product } from "../../../core/entities/Product/Product.js";
import type { ProductEntity } from "../entities/Product.js";

interface DBMapper<Domain, Entity> {
    toDomain: (entity: Entity) => Domain;
    toEntity: (domainModel: Domain) => Entity;
}

export class ProductMapper implements DBMapper<
    Product,
    typeof ProductEntity
> {
    // static можно если без интерфейса
    public static toDomain(entity: typeof ProductEntity): Product {
        return {
            id: entity.id,
            name: entity.name,
            price: entity.price,
            description: entity.description
        };
    }

    public static toEntity(domainModel: Product): typeof ProductEntity {
        return {
            id: domainModel.id,
            name: domainModel.name,
            price: domainModel.price,
            description: domainModel.description
        };
    }
}