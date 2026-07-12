import Product from "../models/products.js";
import Movement from "../models/movements.js";

export const createProduct = async (productData) => {
  const existingProduct = await Product.findOne({ name: productData.name });
  if (existingProduct) {
    throw new Error("Product with this name already exists");
  }
  const product = new Product(productData);
  await product.save();
  return product;
};

export const getAllProducts = async () => {
  return await Product.find();
};

export const getProductById = async (id) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};

export const updateProduct = async (id, updates) => {
  if (updates.quantity !== undefined) {
    throw new Error(
      "Quantity cannot be updated directly. Use movements instead.",
    );
  }
  const product = await Product.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};

export const deleteProduct = async (id) => {
  const movements = await Movement.find({ productId: id });
  if (movements.length > 0) {
    throw new Error(
      "Cannot delete product with existing movements. Delete movements first or archive product.",
    );
  }
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};
