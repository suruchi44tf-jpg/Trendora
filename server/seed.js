import 'dotenv/config';
import mongoose from 'mongoose';
import { products } from '../src/data/products.js';
import Product from './models/Product.js';

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is missing. Set it in your local .env file.');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  const operations = products.map((product) => ({
    updateOne: {
      filter: { id: product.id },
      update: { $set: product },
      upsert: true,
    },
  }));
  await Product.bulkWrite(operations);
  console.log(`Seeded ${products.length} Trendora products.`);
} catch (error) {
  console.error('Could not seed products:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
