const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    sku: String,
    color: String,
    size: String,
    quantity: Number,
    price_per_piece: Number,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    order_number: { type: String, required: true, unique: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    customer: {
      name: String,
      shipping_address: String,
      phone: String,
    },
    items: [orderItemSchema],
    pricing: {
      subtotal: Number,
      discount_applied: { type: Number, default: 0 },
      net_total: Number,
    },
    payment: {
      method: String,
      status: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
      },
      paid_at: Date,
      slip_image_url: String,
    },
    fulfillment: {
      status: {
        type: String,
        enum: ["pending", "processing", "shipped", "delivered"],
        default: "pending",
      },
      tracking_number: String,
      shipped_at: Date,
    },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

module.exports = mongoose.model("Order", orderSchema);
