const mongoose = require("mongoose");

const shippingAddressSchema = new mongoose.Schema(
  {
    is_default: { type: Boolean, default: false },
    address_line: { type: String, required: true },
    province: { type: String, required: true },
    postal_code: { type: String, required: true },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    phone: { type: String },
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    shipping_addresses: [shippingAddressSchema],
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

module.exports = mongoose.model("User", userSchema);
