import { MovementRepository } from "../../domain/repositories/movementRepository.js";

const isNetworkStyleError = (err) => {
  const message = String(err?.message || "").toLowerCase();

  return (
    err instanceof TypeError ||
    message.includes("failed to fetch") ||
    message.includes("networkerror") ||
    message.includes("cors")
  );
};

export class FallbackMovementRepo extends MovementRepository {
  constructor(remoteRepo, localRepo) {
    super();

    this.remoteRepo = remoteRepo;
    this.localRepo = localRepo;
  }

  async getAll() {
    try {
      return await this.remoteRepo.getAll();
    } catch (err) {
      if (!isNetworkStyleError(err)) {
        throw err;
      }
      return await this.localRepo.getAll();
    }
  }

  async create(movement) {
    try {
      return await this.remoteRepo.create(movement);
    } catch (err) {
      if (!isNetworkStyleError(err)) {
        throw err;
      }
      return await this.localRepo.create(movement);
    }
  }

  async clearAll() {
    try {
      return await this.remoteRepo.clearAll();
    } catch (err) {
      if (!isNetworkStyleError(err)) {
        throw err;
      }
      return await this.localRepo.clearAll();
    }
  }
}
