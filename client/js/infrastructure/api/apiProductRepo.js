import { ProductRepository } from "../../domain/repositories/productRepository.js";
import { Product } from "../../domain/entities/product.js";
import { apiRequest } from "./apiClient.js";

export class ApiProductRepo extends ProductRepository {
  map(apiProduct) {
    return new Product(
      apiProduct._id || apiProduct.id,
      apiProduct.name,
      apiProduct.quantity,
      apiProduct.minQuantity,
    );
  }

  async getAll() {
    const data = await apiRequest("/api/products");

    return data.map((p) => this.map(p));
  }

  async create(product) {
    const data = await apiRequest("/api/products", {
      method: "POST",
      body: JSON.stringify({
        name: product.name,
        quantity: product.quantity,
        minQuantity: product.minStock,
      }),
    });

    return this.map(data);
  }

  async update(id, updates) {
    const payload = {};

    if (updates.name !== undefined) {
      payload.name = updates.name;
    }

    if (updates.minStock !== undefined) {
      payload.minQuantity = updates.minStock;
    }

    const data = await apiRequest(`/api/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });

    return this.map(data);
  }

  async delete(id) {
    await apiRequest(`/api/products/${id}`, {
      method: "DELETE",
    });

    return true;
  }
}
