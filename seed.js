// Run with: node seed.js
// Creates an admin account + sample categories & products for testing
require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Category = require("./models/Category");
const Product = require("./models/Product");

async function seed() {
  await connectDB();

  // --- Admin user ---
  const adminEmail = "admin@freshcart.com";
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    const hashed = await bcrypt.hash("Admin@123", 10);
    admin = await User.create({
      name: "Admin",
      email: adminEmail,
      phone: "9999999999",
      password: hashed,
      role: "admin",
    });
    console.log("Admin created -> email: admin@freshcart.com | password: Admin@123");
  } else {
    console.log("Admin already exists");
  }

  // --- Categories ---
  const categoryNames = ["Fruits & Vegetables", "Dairy & Bakery", "Grains & Staples", "Beverages", "Snacks"];
  const categoryDocs = {};
  for (const name of categoryNames) {
    let cat = await Category.findOne({ name });
    if (!cat) cat = await Category.create({ name });
    categoryDocs[name] = cat;
  }
  console.log("Categories ready");

  // --- Products ---
  const imageMap = {
    "Fresh Tomatoes (1kg)": "/images/tomatoes.svg",
    "Bananas (dozen)": "/images/banana.svg",
    "Toned Milk (1L)": "/images/milk.svg",
    "Brown Bread": "/images/bread.svg",
    "Basmati Rice (5kg)": "/images/rice.svg",
    "Wheat Atta (5kg)": "/images/no-image.svg",
    "Orange Juice (1L)": "/images/juice.svg",
    "Green Tea (25 bags)": "/images/no-image.svg",
    "Potato Chips": "/images/chips.svg",
    "Mixed Namkeen (400g)": "/images/no-image.svg",
  };

  const sampleProducts = [
    { name: "Fresh Tomatoes (1kg)", price: 40, stock: 100, category: "Fruits & Vegetables" },
    { name: "Bananas (dozen)", price: 55, stock: 80, category: "Fruits & Vegetables" },
    { name: "Toned Milk (1L)", price: 60, stock: 60, category: "Dairy & Bakery" },
    { name: "Brown Bread", price: 45, stock: 40, category: "Dairy & Bakery" },
    { name: "Basmati Rice (5kg)", price: 480, stock: 30, category: "Grains & Staples" },
    { name: "Wheat Atta (5kg)", price: 250, stock: 50, category: "Grains & Staples" },
    { name: "Orange Juice (1L)", price: 120, stock: 45, category: "Beverages" },
    { name: "Green Tea (25 bags)", price: 150, stock: 35, category: "Beverages" },
    { name: "Potato Chips", price: 30, stock: 70, category: "Snacks" },
    { name: "Mixed Namkeen (400g)", price: 90, stock: 55, category: "Snacks" },
  ];

  for (const p of sampleProducts) {
    const exists = await Product.findOne({ name: p.name });
    if (!exists) {
      await Product.create({
        name: p.name,
        price: p.price,
        stock: p.stock,
        category: categoryDocs[p.category]._id,
        image: imageMap[p.name] || "/images/no-image.svg",
      });
    }
  }
  console.log("Sample products ready");

  console.log("\nSeeding complete. You can now run: npm start");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
