import { ApiProductRepo } from "./infrastructure/api/apiProductRepo.js";
import { ApiMovementRepo } from "./infrastructure/api/apiMovementRepo.js";
import { LocalProductRepo } from "./infrastructure/storage/localProductRepo.js";
import { LocalMovementRepo } from "./infrastructure/storage/localMovementRepo.js";
import { FallbackProductRepo } from "./infrastructure/fallback/fallbackProductRepo.js";
import { FallbackMovementRepo } from "./infrastructure/fallback/fallbackMovementRepo.js";
import { InventoryService } from "./application/services/inventoryService.js";
import { InventoryPresenter } from "./presentation/iInventoryPresenter.js";

const productRepo = new FallbackProductRepo(
  new ApiProductRepo(),
  new LocalProductRepo(),
);

const movementRepo = new FallbackMovementRepo(
  new ApiMovementRepo(),
  new LocalMovementRepo(),
);

const inventoryService = new InventoryService(productRepo, movementRepo);

new InventoryPresenter(inventoryService);

console.log("✅ StockFlow ready");
