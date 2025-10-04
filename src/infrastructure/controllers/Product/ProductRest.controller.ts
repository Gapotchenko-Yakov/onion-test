import type { ProductService } from "../../../core/services/ProductService/ProductService.js";

export class RestProductController {
    constructor(readonly productService: ProductService) { }

    async createNewProduct(req, res) {
        try {
            const { title, description, price } = req.body;
            const createNewProductDto = { title, description, price };
            await this.productService.createNewProduct(createNewProductDto);
        } catch (e) {
            res.status(400).json('Продукт не создан ... ' + e.message)
        }
    }
}