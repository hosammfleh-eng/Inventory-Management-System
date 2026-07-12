import express from "express";
import * as movementController from "../controllers/movementController.js";

const router = express.Router();

router.post("/", movementController.createMovement);
router.get("/", movementController.getMovements);
router.get("/:id", movementController.getMovementById);
export default router;