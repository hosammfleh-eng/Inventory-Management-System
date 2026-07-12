import { MovementRepository } from "../../domain/repositories/movementRepository.js";
import { Movement } from "../../domain/entities/movement.js";
import {
  STORAGE_KEYS,
  readStorageArray,
  writeStorageArray,
  nextStoredId,
} from "./storage.js";

const normalizeId = (value) => (value == null ? "" : String(value));

export class LocalMovementRepo extends MovementRepository {
  map(item) {
    return new Movement(
      normalizeId(item.id),
      normalizeId(item.productId),
      item.productName,
      item.type,
      item.quantity,
      item.timestamp,
      item.note || "",
    );
  }

  async getAll() {
    return readStorageArray(STORAGE_KEYS.movements).map((item) =>
      this.map(item),
    );
  }

  async create(movement) {
    const productId = normalizeId(movement.productId);
    const quantity = Number(movement.quantity) || 0;

    if (quantity <= 0) {
      throw new Error("Quantity must be > 0");
    }

    const products = readStorageArray(STORAGE_KEYS.products);
    const index = products.findIndex(
      (item) => normalizeId(item.id) === productId,
    );

    if (index === -1) {
      throw new Error("Product not found");
    }

    const product = products[index];

    if (movement.type === "add") {
      product.quantity = Number(product.quantity) + quantity;
    } else if (movement.type === "withdraw") {
      if (Number(product.quantity) < quantity) {
        throw new Error("Insufficient stock");
      }
      product.quantity = Number(product.quantity) - quantity;
    } else {
      throw new Error("Invalid movement type");
    }

    products[index] = product;
    writeStorageArray(STORAGE_KEYS.products, products);

    const movements = readStorageArray(STORAGE_KEYS.movements);
    const storedMovement = {
      id: nextStoredId(STORAGE_KEYS.movementSequence),
      productId,
      productName: product.name,
      type: movement.type,
      quantity,
      timestamp: movement.timestamp || new Date().toISOString(),
      note: movement.note || "",
    };

    movements.unshift(storedMovement);
    writeStorageArray(STORAGE_KEYS.movements, movements);

    return this.map(storedMovement);
  }

  async clearAll() {
    writeStorageArray(STORAGE_KEYS.movements, []);
  }
}
