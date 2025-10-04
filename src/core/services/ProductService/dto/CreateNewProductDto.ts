import type { CreateProductDto } from "../../../repositories/ProductRepository/dto/createProduct.dto.js";

export class CreateNewProductDto implements CreateProductDto {
    readonly id: string;

    constructor(
        readonly name: string,
        readonly price: number,
        readonly description: string,
    ) { }
}