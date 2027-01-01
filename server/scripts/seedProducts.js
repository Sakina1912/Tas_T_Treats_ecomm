import mongoose from "mongoose";
import connectDB from "../src/config/db.js";
import Product from "../src/models/Product.js";
import products from "../src/data/products.js";

try {
  await connectDB();
  await Product.deleteMany({});
  const created = await Product.insertMany(products);
  console.log(`${created.length} products seeded successfully`);
} catch (error) {
  console.error("Error seeding products:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
