import { ProductRepository } from "../../domain/repositories/productRepository.js";
import { Product } from "../../domain/entities/product.js";

import {
  STORAGE_KEYS,
  readStorageArray,
  writeStorageArray,
  nextStoredId,
} from "./storage.js";

export class LocalProductRepo extends ProductRepository {
  map(item) {
    return new Product(item.id, item.name, item.quantity, item.minStock);
  }

  async getAll() {
    return readStorageArray(STORAGE_KEYS.products).map((p) => this.map(p));
  }

  async create(product) {
    const products = readStorageArray(STORAGE_KEYS.products);

    const storedProduct = {
      id: nextStoredId(STORAGE_KEYS.productSequence),
      name: product.name,
      quantity: product.quantity,
      minStock: product.minStock,
    };

    products.push(storedProduct);

    writeStorageArray(STORAGE_KEYS.products, products);

    return this.map(storedProduct);
  }

  async update(id, updates) {
    const products = readStorageArray(STORAGE_KEYS.products);
    const index = products.findIndex((item) => String(item.id) === String(id));

    if (index === -1) {
      throw new Error("Product not found");
    }

    if (updates.name !== undefined) {
      products[index].name = updates.name;
    }

    if (updates.minStock !== undefined) {
      products[index].minStock = Number(updates.minStock);
    }

    writeStorageArray(STORAGE_KEYS.products, products);

    return this.map(products[index]);
  }

  async delete(id) {
    const products = readStorageArray(STORAGE_KEYS.products);
    const exists = products.some((item) => String(item.id) === String(id));

    if (!exists) {
      throw new Error("Product not found");
    }

    const next = products.filter((item) => String(item.id) !== String(id));
    writeStorageArray(STORAGE_KEYS.products, next);

    return true;
  }
}
