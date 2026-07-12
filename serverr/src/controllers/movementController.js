import * as movementService from "../services/movementService.js";
export const createMovement = async (req, res) => {
  try {
    const result = await movementService.createMovement(req.body);
    res.status(201).json({
      success: true,
      data: result.movement,
      updatedProduct: result.updatedProduct,
      alert: result.alert,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getMovements = async (req, res) => {
  try {
    const filter = {};
    if (req.query.productId) {
      filter.productId = req.query.productId;
    }
    const movements = await movementService.getMovements(filter);
    res.status(200).json({ success: true, data: movements });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMovementById = async (req, res) => {
  try {
    const movement = await movementService.getMovementById(req.params.id);
    res.status(200).json({ success: true, data: movement });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};
