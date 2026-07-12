import Movement from '../models/movements.js';
import Product from '../models/products.js';

const checkAndAlert = (product) => {
  if (product.quantity < product.minQuantity) {
    const message = "⚠️ ALERT: Product ${product.name} has quantity ${product.quantity} which is below minimum threshold ${product.minQuantity}.";
    console.log(message);
    return message;
  }
  return null;
};

export const createMovement = async (movementData) => {
  const { productId, type, quantity, note } = movementData;
  
  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }
  
  let newQuantity;
  if (type === 'add') {
    newQuantity = product.quantity + quantity;
  } else if (type === 'remove') {
    if (product.quantity < quantity) {
      throw new Error("Insufficient stock. Available: ${product.quantity}, Requested: ${quantity}");
    }
    newQuantity = product.quantity - quantity;
  } else {
    throw new Error('Invalid movement type. Use "add" or "remove"');
  }
  
  product.quantity = newQuantity;
  await product.save();
  
  const movement = new Movement({
    productId,
    type,
    quantity,
    note: note || ''
  });
  await movement.save();
  
  const alertMessage = checkAndAlert(product);
  
  const populatedMovement = await Movement.findById(movement._id).populate('productId', 'name minQuantity');
  
  return {
    movement: populatedMovement,
    updatedProduct: product,
    alert: alertMessage
  };
};

export const getMovements = async (filter = {}) => {
  const movements = await Movement.find(filter)
    .populate('productId', 'name minQuantity')
    .sort({ date: -1 });
  return movements;
};

export const getMovementById = async (id) => {
  const movement = await Movement.findById(id).populate('productId', 'name minQuantity');
  if (!movement) {
    throw new Error('Movement not found');
  }
  return movement;
};