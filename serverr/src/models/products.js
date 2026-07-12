import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      unique: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Quantity cannot be negative"],
    },
    minQuantity: {
      type: Number,
      required: [true, "Minimum quantity is required"],
      min: [0, "Minimum quantity cannot be negative"],
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Product", productSchema);
