import { MovementRepository } from "../../domain/repositories/movementRepository.js";
import { Movement } from "../../domain/entities/movement.js";
import { apiRequest } from "./apiClient.js";

export class ApiMovementRepo extends MovementRepository {
  map(apiMovement) {
    const product = apiMovement.productId || {};

    return new Movement(
      apiMovement._id || apiMovement.id,
      product._id || apiMovement.productId,
      product.name || "Unknown",
      apiMovement.type === "remove" ? "withdraw" : apiMovement.type,
      apiMovement.quantity,
      apiMovement.date || apiMovement.createdAt,
      apiMovement.note || "",
    );
  }

  async getAll() {
    const data = await apiRequest("/api/movements");

    return (data || []).map((item) => this.map(item));
  }

  async create(movement) {
    const type = movement.type === "withdraw" ? "remove" : movement.type;

    const data = await apiRequest("/api/movements", {
      method: "POST",
      body: JSON.stringify({
        productId: movement.productId,
        type,
        quantity: Number(movement.quantity),
        note: movement.note || "",
      }),
    });

    return this.map(data);
  }

  async clearAll() {
    throw new Error("Clear movement log is not supported by the API");
  }
}
