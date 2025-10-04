import type { Product } from "../../../core/entities/Product/Product.js";

export default (product: Product) => `<div>
    <h2>${product.name}</h2>
    <p>${product.description}</p>
</div>`