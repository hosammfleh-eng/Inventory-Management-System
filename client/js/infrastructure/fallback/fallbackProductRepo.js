import { ProductRepository } from "../../domain/repositories/productRepository.js";

const isNetworkStyleError = (err) => {
  const message = String(err?.message || "").toLowerCase();

  return (
    err instanceof TypeError ||
    message.includes("failed to fetch") ||
    message.includes("networkerror") ||
    message.includes("cors")
  );
};

export class FallbackProductRepo extends ProductRepository {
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

  async create(product) {
    try {
      return await this.remoteRepo.create(product);
    } catch (err) {
      if (!isNetworkStyleError(err)) {
        throw err;
      }
      return await this.localRepo.create(product);
    }
  }

  async update(id, updates) {
    try {
      return await this.remoteRepo.update(id, updates);
    } catch (err) {
      if (!isNetworkStyleError(err)) {
        throw err;
      }
      return await this.localRepo.update(id, updates);
    }
  }

  async delete(id) {
    try {
      return await this.remoteRepo.delete(id);
    } catch (err) {
      if (!isNetworkStyleError(err)) {
        throw err;
      }
      return await this.localRepo.delete(id);
    }
  }
}
