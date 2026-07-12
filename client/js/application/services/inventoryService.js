import { Product } from "../../domain/entities/product.js";
import { Movement } from "../../domain/entities/movement.js";

export class InventoryService {
  constructor(productRepo, movementRepo) {
    this.productRepo = productRepo;
    this.movementRepo = movementRepo;
  }

  async getAllProducts() {
    return await this.productRepo.getAll();
  }

  async addProduct(productData) {
    const { name, quantity, minStock } = productData;

    if (!name || name.trim() === "") {
      throw new Error("Product name required");
    }

    const newProduct = new Product(
      null,
      name.trim(),
      Number(quantity) || 0,
      Number(minStock) || 0,
    );

    return await this.productRepo.create(newProduct);
  }

  async updateProduct(productId, updateData) {
    const products = await this.productRepo.getAll();
    const existing = products.find(
      (item) => String(item.id) === String(productId),
    );

    if (!existing) {
      throw new Error("Product not found");
    }

    const name =
      updateData.name !== undefined
        ? String(updateData.name).trim()
        : existing.name;
    const minStock =
      updateData.minStock !== undefined
        ? Number(updateData.minStock)
        : Number(existing.minStock);
    const targetQuantity =
      updateData.quantity !== undefined
        ? Number(updateData.quantity)
        : Number(existing.quantity);

    if (!name) {
      throw new Error("Product name required");
    }

    if (Number.isNaN(minStock) || minStock < 0) {
      throw new Error("Minimum stock must be 0 or greater");
    }

    if (Number.isNaN(targetQuantity) || targetQuantity < 0) {
      throw new Error("Quantity must be 0 or greater");
    }

    if (name !== existing.name || minStock !== Number(existing.minStock)) {
      await this.productRepo.update(productId, { name, minStock });
    }

    const delta = targetQuantity - Number(existing.quantity);
    if (delta !== 0) {
      if (!this.movementRepo) {
        throw new Error("Movement repository is not configured");
      }

      await this.movementRepo.create(
        new Movement(
          null,
          existing.id,
          existing.name,
          delta > 0 ? "add" : "withdraw",
          Math.abs(delta),
          new Date().toISOString(),
          "Quantity adjusted in edit",
        ),
      );
    }

    const updatedProducts = await this.productRepo.getAll();
    return (
      updatedProducts.find((item) => String(item.id) === String(productId)) ||
      existing
    );
  }

  async deleteProduct(productId) {
    return await this.productRepo.delete(productId);
  }

  async getLowStockProducts() {
    const products = await this.productRepo.getAll();

    return products.filter((p) => p.isLowStock());
  }

  async getAllMovements() {
    if (!this.movementRepo) {
      return [];
    }

    return await this.movementRepo.getAll();
  }

  async performStockOperation(productId, operationType, qty) {
    if (!this.movementRepo) {
      throw new Error("Movement repository is not configured");
    }

    const quantity = Number(qty) || 0;
    if (quantity <= 0) {
      throw new Error("Quantity must be > 0");
    }

    const products = await this.productRepo.getAll();
    const product = products.find(
      (item) => String(item.id) === String(productId),
    );

    if (!product) {
      throw new Error("Product not found");
    }

    if (operationType === "withdraw" && Number(product.quantity) < quantity) {
      throw new Error("Insufficient stock");
    }

    await this.movementRepo.create(
      new Movement(
        null,
        product.id,
        product.name,
        operationType,
        quantity,
        new Date().toISOString(),
      ),
    );

    const updatedProducts = await this.productRepo.getAll();
    const updatedProduct = updatedProducts.find(
      (item) => String(item.id) === String(productId),
    );

    return {
      product: updatedProduct || product,
      lowStockWarning: (updatedProduct || product).isLowStock(),
    };
  }
}
