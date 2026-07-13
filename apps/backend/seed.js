require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Product = require("./models/Product");
const Capsule = require("./models/Capsule");
const Order = require("./models/Order");

const { ObjectId } = mongoose.Types;

// ── IDs ──────────────────────────────────────────────────────────────────────
const userIds = {
  jane: new ObjectId("65f000000000000000000001"),
  john: new ObjectId("65f000000000000000000002"),
  alice: new ObjectId("65f000000000000000000003"),
  bob: new ObjectId("65f000000000000000000004"),
  admin: new ObjectId("65f000000000000000000005"),
};

const productIds = {
  whiteLinenShirt: new ObjectId("65f000000000000000000020"),
  charcoalOversizedTee: new ObjectId("65f000000000000000000021"),
  beigeCargoPants: new ObjectId("65f000000000000000000022"),
  blackLeatherJacket: new ObjectId("65f000000000000000000023"),
  creamKnitSweater: new ObjectId("65f000000000000000000024"),
  navyWoolBlazer: new ObjectId("65f000000000000000000025"),
};

const capsuleIds = {
  cafeVibe: new ObjectId("65f000000000000000000010"),
  monochromeEdit: new ObjectId("65f000000000000000000011"),
  streetLuxe: new ObjectId("65f000000000000000000012"),
  weekendRelax: new ObjectId("65f000000000000000000013"),
  afterDark: new ObjectId("65f000000000000000000014"),
};

const orderIds = {
  order1: new ObjectId("65f000000000000000000030"),
  order2: new ObjectId("65f000000000000000000031"),
};

// ── Users ────────────────────────────────────────────────────────────────────
const users = [
  {
    _id: userIds.jane,
    email: "jane@example.com",
    password: "$2b$10$hashed_demo_customer",
    first_name: "Jane",
    last_name: "Doe",
    phone: "081-234-5678",
    role: "customer",
    shipping_addresses: [
      {
        is_default: true,
        address_line: "123 Sukhumvit Rd",
        province: "Bangkok",
        postal_code: "10110",
      },
    ],
    created_at: new Date("2025-01-15T08:00:00Z"),
    updated_at: new Date("2025-06-10T12:30:00Z"),
  },
  {
    _id: userIds.john,
    email: "john@example.com",
    password: "$2b$10$hashed_demo_customer",
    first_name: "John",
    last_name: "Smith",
    phone: "089-876-5432",
    role: "customer",
    shipping_addresses: [
      {
        is_default: true,
        address_line: "456 Silom Rd",
        province: "Bangkok",
        postal_code: "10500",
      },
    ],
    created_at: new Date("2025-02-20T09:00:00Z"),
    updated_at: new Date("2025-06-01T10:00:00Z"),
  },
  {
    _id: userIds.alice,
    email: "alice@example.com",
    password: "$2b$10$hashed_demo_customer",
    first_name: "Alice",
    last_name: "Wong",
    phone: "086-111-2233",
    role: "customer",
    shipping_addresses: [
      {
        is_default: true,
        address_line: "789 Ratchadaphisek Rd",
        province: "Bangkok",
        postal_code: "10400",
      },
    ],
    created_at: new Date("2025-03-10T07:00:00Z"),
    updated_at: new Date("2025-05-20T14:00:00Z"),
  },
  {
    _id: userIds.bob,
    email: "bob@example.com",
    password: "$2b$10$hashed_demo_customer",
    first_name: "Bob",
    last_name: "Tanaka",
    phone: "092-333-4455",
    role: "customer",
    shipping_addresses: [
      {
        is_default: true,
        address_line: "321 Charoen Krung Rd",
        province: "Bangkok",
        postal_code: "10100",
      },
    ],
    created_at: new Date("2025-04-05T06:00:00Z"),
    updated_at: new Date("2025-05-15T09:00:00Z"),
  },
  {
    _id: userIds.admin,
    email: "admin@flexiwardrobe.com",
    password: "$2b$10$hashed_demo_admin",
    first_name: "Admin",
    last_name: "Flexi",
    phone: "080-000-0000",
    role: "admin",
    shipping_addresses: [],
    created_at: new Date("2025-01-01T00:00:00Z"),
    updated_at: new Date("2025-06-10T00:00:00Z"),
  },
];

// ── Products ─────────────────────────────────────────────────────────────────
const products = [
  {
    _id: productIds.whiteLinenShirt,
    name: "White Linen Shirt",
    base_price: 890,
    description: "Lightweight breathable linen shirt with a relaxed fit.",
    image_urls: ["/images/products/white-linen-shirt-1.jpg"],
    variants: [
      { sku: "WLS-WHT-S", color: "White", size: "S", stock: 12 },
      { sku: "WLS-WHT-M", color: "White", size: "M", stock: 18 },
      { sku: "WLS-WHT-L", color: "White", size: "L", stock: 10 },
    ],
    created_at: new Date("2025-01-20T10:00:00Z"),
    updated_at: new Date("2025-05-01T10:00:00Z"),
  },
  {
    _id: productIds.charcoalOversizedTee,
    name: "Charcoal Oversized Tee",
    base_price: 590,
    description: "Heavyweight cotton oversized tee with dropped shoulders.",
    image_urls: ["/images/products/charcoal-oversized-tee-1.jpg"],
    variants: [
      { sku: "COT-CHG-S", color: "Charcoal", size: "S", stock: 20 },
      { sku: "COT-CHG-M", color: "Charcoal", size: "M", stock: 25 },
      { sku: "COT-CHG-L", color: "Charcoal", size: "L", stock: 15 },
    ],
    created_at: new Date("2025-02-10T10:00:00Z"),
    updated_at: new Date("2025-05-05T10:00:00Z"),
  },
  {
    _id: productIds.beigeCargoPants,
    name: "Beige Cargo Pants",
    base_price: 1290,
    description: "Relaxed-fit cargo pants with utility pockets and drawstring hem.",
    image_urls: ["/images/products/beige-cargo-pants-1.jpg"],
    variants: [
      { sku: "BCP-BEG-28", color: "Beige", size: "28", stock: 8 },
      { sku: "BCP-BEG-30", color: "Beige", size: "30", stock: 14 },
      { sku: "BCP-BEG-32", color: "Beige", size: "32", stock: 10 },
    ],
    created_at: new Date("2025-02-15T10:00:00Z"),
    updated_at: new Date("2025-05-10T10:00:00Z"),
  },
  {
    _id: productIds.blackLeatherJacket,
    name: "Black Leather Jacket",
    base_price: 4590,
    description: "Premium lambskin leather jacket with minimalist hardware.",
    image_urls: ["/images/products/black-leather-jacket-1.jpg"],
    variants: [
      { sku: "BLJ-BLK-S", color: "Black", size: "S", stock: 5 },
      { sku: "BLJ-BLK-M", color: "Black", size: "M", stock: 7 },
      { sku: "BLJ-BLK-L", color: "Black", size: "L", stock: 4 },
    ],
    created_at: new Date("2025-03-01T10:00:00Z"),
    updated_at: new Date("2025-05-15T10:00:00Z"),
  },
  {
    _id: productIds.creamKnitSweater,
    name: "Cream Knit Sweater",
    base_price: 1490,
    description: "Soft merino wool knit sweater in a relaxed silhouette.",
    image_urls: ["/images/products/cream-knit-sweater-1.jpg"],
    variants: [
      { sku: "CKS-CRM-S", color: "Cream", size: "S", stock: 10 },
      { sku: "CKS-CRM-M", color: "Cream", size: "M", stock: 16 },
      { sku: "CKS-CRM-L", color: "Cream", size: "L", stock: 8 },
    ],
    created_at: new Date("2025-03-15T10:00:00Z"),
    updated_at: new Date("2025-05-20T10:00:00Z"),
  },
  {
    _id: productIds.navyWoolBlazer,
    name: "Navy Wool Blazer",
    base_price: 2890,
    description: "Structured single-breasted blazer in Italian wool.",
    image_urls: ["/images/products/navy-wool-blazer-1.jpg"],
    variants: [
      { sku: "NWB-NVY-S", color: "Navy", size: "S", stock: 6 },
      { sku: "NWB-NVY-M", color: "Navy", size: "M", stock: 9 },
      { sku: "NWB-NVY-L", color: "Navy", size: "L", stock: 5 },
    ],
    created_at: new Date("2025-04-01T10:00:00Z"),
    updated_at: new Date("2025-05-25T10:00:00Z"),
  },
];

// ── Capsules ─────────────────────────────────────────────────────────────────
const capsules = [
  {
    _id: capsuleIds.cafeVibe,
    title: "Cafe Vibe",
    description: "Light neutral tones for coffee meetings and brunch dates.",
    image_url: "/images/capsules/cafe-vibe.jpg",
    is_active: true,
    products: [
      productIds.whiteLinenShirt,
      productIds.charcoalOversizedTee,
      productIds.creamKnitSweater,
    ],
    created_at: new Date("2025-02-01T10:00:00Z"),
    updated_at: new Date("2025-05-01T10:00:00Z"),
  },
  {
    _id: capsuleIds.monochromeEdit,
    title: "Monochrome Edit",
    description: "Black and white essentials for a sharp minimalist look.",
    image_url: "/images/capsules/monochrome-edit.jpg",
    is_active: true,
    products: [
      productIds.charcoalOversizedTee,
      productIds.blackLeatherJacket,
      productIds.beigeCargoPants,
    ],
    created_at: new Date("2025-02-15T10:00:00Z"),
    updated_at: new Date("2025-05-05T10:00:00Z"),
  },
  {
    _id: capsuleIds.streetLuxe,
    title: "Street Luxe",
    description: "Elevated streetwear blending comfort with high fashion.",
    image_url: "/images/capsules/street-luxe.jpg",
    is_active: true,
    products: [
      productIds.blackLeatherJacket,
      productIds.navyWoolBlazer,
      productIds.beigeCargoPants,
    ],
    created_at: new Date("2025-03-01T10:00:00Z"),
    updated_at: new Date("2025-05-10T10:00:00Z"),
  },
  {
    _id: capsuleIds.weekendRelax,
    title: "Weekend Relax",
    description: "Laid-back pieces for lazy weekends and休闲 afternoons.",
    image_url: "/images/capsules/weekend-relax.jpg",
    is_active: true,
    products: [
      productIds.creamKnitSweater,
      productIds.whiteLinenShirt,
      productIds.beigeCargoPants,
    ],
    created_at: new Date("2025-03-15T10:00:00Z"),
    updated_at: new Date("2025-05-15T10:00:00Z"),
  },
  {
    _id: capsuleIds.afterDark,
    title: "After Dark",
    description: "Night-out essentials with a moody, refined edge.",
    image_url: "/images/capsules/after-dark.jpg",
    is_active: true,
    products: [
      productIds.blackLeatherJacket,
      productIds.navyWoolBlazer,
      productIds.charcoalOversizedTee,
    ],
    created_at: new Date("2025-04-01T10:00:00Z"),
    updated_at: new Date("2025-05-20T10:00:00Z"),
  },
];

// ── Orders ───────────────────────────────────────────────────────────────────
const orders = [
  {
    _id: orderIds.order1,
    order_number: "FW-00001",
    user_id: userIds.jane,
    customer: {
      name: "Jane Doe",
      shipping_address: "123 Sukhumvit Rd, Bangkok 10110",
      phone: "081-234-5678",
    },
    items: [
      {
        product_id: productIds.whiteLinenShirt,
        name: "White Linen Shirt",
        sku: "WLS-WHT-M",
        color: "White",
        size: "M",
        quantity: 1,
        price_per_piece: 890,
      },
      {
        product_id: productIds.charcoalOversizedTee,
        name: "Charcoal Oversized Tee",
        sku: "COT-CHG-L",
        color: "Charcoal",
        size: "L",
        quantity: 2,
        price_per_piece: 590,
      },
    ],
    pricing: {
      subtotal: 2070,
      discount_applied: 0,
      net_total: 2070,
    },
    payment: {
      method: "bank_transfer",
      status: "paid",
      paid_at: new Date("2025-04-20T14:00:00Z"),
      slip_image_url: null,
    },
    fulfillment: {
      status: "shipped",
      tracking_number: "TH123456789",
      shipped_at: new Date("2025-04-22T09:00:00Z"),
    },
    created_at: new Date("2025-04-20T13:00:00Z"),
    updated_at: new Date("2025-04-22T09:00:00Z"),
  },
  {
    _id: orderIds.order2,
    order_number: "FW-00002",
    user_id: userIds.john,
    customer: {
      name: "John Smith",
      shipping_address: "456 Silom Rd, Bangkok 10500",
      phone: "089-876-5432",
    },
    items: [
      {
        product_id: productIds.blackLeatherJacket,
        name: "Black Leather Jacket",
        sku: "BLJ-BLK-M",
        color: "Black",
        size: "M",
        quantity: 1,
        price_per_piece: 4590,
      },
    ],
    pricing: {
      subtotal: 4590,
      discount_applied: 500,
      net_total: 4090,
    },
    payment: {
      method: "bank_transfer",
      status: "paid",
      paid_at: new Date("2025-05-01T10:00:00Z"),
      slip_image_url: null,
    },
    fulfillment: {
      status: "delivered",
      tracking_number: "TH987654321",
      shipped_at: new Date("2025-05-03T08:00:00Z"),
    },
    created_at: new Date("2025-05-01T09:00:00Z"),
    updated_at: new Date("2025-05-10T16:00:00Z"),
  },
];

// ── Seed ─────────────────────────────────────────────────────────────────────
async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for seeding...");

    await User.deleteMany({});
    await Product.deleteMany({});
    await Capsule.deleteMany({});
    await Order.deleteMany({});
    console.log("Cleared existing collections.");

    await User.insertMany(users);
    console.log(`Seeded ${users.length} users.`);

    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products.`);

    await Capsule.insertMany(capsules);
    console.log(`Seeded ${capsules.length} capsules.`);

    await Order.insertMany(orders);
    console.log(`Seeded ${orders.length} orders.`);

    console.log("\nDatabase seeded successfully.");
  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
}

seed();
