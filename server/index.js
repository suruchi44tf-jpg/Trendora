import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import { randomBytes } from 'node:crypto';
import Order from './models/Order.js';
import Product from './models/Product.js';
import User from './models/User.js';
import { createAuthToken, hashPassword, verifyAuthToken, verifyPassword } from './auth.js';

const app = express();
const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGODB_URI;
const jwtSecret = process.env.JWT_SECRET;

app.use(cors());
app.use(express.json({ limit: '50kb' }));

function publicUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    cart: user.cart,
    wishlist: user.wishlist,
    recentlyViewed: user.recentlyViewed,
    savedAddress: user.savedAddress,
  };
}

function requireAuth(request, response, next) {
  const token = request.get('authorization')?.replace(/^Bearer\s+/i, '');
  const claims = verifyAuthToken(token, jwtSecret);
  if (!claims) return response.status(401).json({ message: 'Please sign in to continue.' });
  request.userId = claims.sub;
  next();
}

app.get('/api/health', (_request, response) => {
  response.json({ ok: true, database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.post('/api/auth/signup', async (request, response, next) => {
  try {
    const name = String(request.body?.name ?? '').trim();
    const email = String(request.body?.email ?? '').trim().toLowerCase();
    const password = String(request.body?.password ?? '');
    if (name.length < 2 || name.length > 80) return response.status(400).json({ message: 'Enter a name between 2 and 80 characters.' });
    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 160) return response.status(400).json({ message: 'Enter a valid email address.' });
    if (password.length < 8 || password.length > 128) return response.status(400).json({ message: 'Choose a password between 8 and 128 characters.' });
    const user = await User.create({ name, email, passwordHash: await hashPassword(password) });
    response.status(201).json({ token: createAuthToken(user._id, jwtSecret), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return response.status(409).json({ message: 'An account with this email already exists. Sign in instead.' });
    next(error);
  }
});

app.post('/api/auth/login', async (request, response, next) => {
  try {
    const email = String(request.body?.email ?? '').trim().toLowerCase();
    const password = String(request.body?.password ?? '');
    if (!email || !password) return response.status(400).json({ message: 'Enter your email and password.' });
    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user || !(await verifyPassword(password, user.passwordHash))) return response.status(401).json({ message: 'Email or password is incorrect.' });
    response.json({ token: createAuthToken(user._id, jwtSecret), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/auth/me', requireAuth, async (request, response, next) => {
  try {
    const user = await User.findById(request.userId);
    if (!user) return response.status(401).json({ message: 'This account is no longer available. Please sign in again.' });
    response.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

app.patch('/api/auth/me/state', requireAuth, async (request, response, next) => {
  try {
    const updates = {};
    const state = request.body ?? {};
    if (Object.hasOwn(state, 'cart')) {
      if (!Array.isArray(state.cart) || state.cart.length > 100) return response.status(400).json({ message: 'Invalid shopping bag.' });
      const ids = [...new Set(state.cart.map((item) => String(item?.productId ?? '')))];
      const products = await Product.find({ id: { $in: ids } }).lean();
      const productById = new Map(products.map((product) => [product.id, product]));
      const cart = [];
      for (const item of state.cart) {
        const product = productById.get(String(item?.productId ?? ''));
        const size = String(item?.size ?? '');
        const color = String(item?.color ?? '');
        const quantity = Number(item?.quantity);
        if (!product || !product.availableSizes.includes(size) || !product.availableColors.includes(color)
          || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) {
          return response.status(400).json({ message: 'An item in your shopping bag is invalid or unavailable.' });
        }
        cart.push({ productId: product.id, size, color, quantity });
      }
      updates.cart = cart;
    }
    for (const field of ['wishlist', 'recentlyViewed']) {
      if (!Object.hasOwn(state, field)) continue;
      if (!Array.isArray(state[field]) || state[field].length > 100) return response.status(400).json({ message: 'Invalid saved products.' });
      const ids = [...new Set(state[field].map((id) => String(id)))];
      const available = new Set((await Product.find({ id: { $in: ids } }).select('id -_id').lean()).map((product) => product.id));
      updates[field] = ids.filter((id) => available.has(id));
    }
    if (Object.hasOwn(state, 'name')) {
      const name = String(state.name).trim();
      if (name.length < 2 || name.length > 80) return response.status(400).json({ message: 'Enter a name between 2 and 80 characters.' });
      updates.name = name;
    }
    const user = await User.findByIdAndUpdate(request.userId, { $set: updates }, { new: true, runValidators: true });
    if (!user) return response.status(401).json({ message: 'Please sign in again.' });
    response.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/products', async (request, response, next) => {
  try {
    const query = {};
    if (request.query.gender) query.gender = String(request.query.gender);
    if (request.query.category) query.category = String(request.query.category);
    if (request.query.brand) query.brand = String(request.query.brand);
    if (request.query.search) {
      const search = String(request.query.search).slice(0, 80).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.$or = ['name', 'brand', 'category', 'subcategory'].map((field) => ({ [field]: { $regex: search, $options: 'i' } }));
    }
    const products = await Product.find(query).sort({ createdAt: -1 }).lean();
    response.json({ products });
  } catch (error) {
    next(error);
  }
});

app.get('/api/products/:id', async (request, response, next) => {
  try {
    const product = await Product.findOne({ id: request.params.id }).lean();
    if (!product) return response.status(404).json({ message: 'Product not found.' });
    response.json({ product });
  } catch (error) {
    next(error);
  }
});

app.get('/api/orders/mine', requireAuth, async (request, response, next) => {
  try {
    const orders = await Order.find({ userId: request.userId }).sort({ createdAt: -1 }).select('reference items subtotal deliveryFee total status paymentStatus createdAt').lean();
    response.json({ orders });
  } catch (error) {
    next(error);
  }
});

app.post('/api/orders', requireAuth, async (request, response, next) => {
  try {
    const { customer, paymentMethod, items } = request.body ?? {};
    const normalizedCustomer = Object.fromEntries(
      ['name', 'email', 'phone', 'address', 'apartment', 'city', 'state', 'pincode']
        .map((field) => [field, typeof customer?.[field] === 'string' ? customer[field].trim() : '']),
    );
    if (!normalizedCustomer.name || !/^\S+@\S+\.\S+$/.test(normalizedCustomer.email)
      || !normalizedCustomer.phone || !normalizedCustomer.address || !normalizedCustomer.city
      || !normalizedCustomer.state || !normalizedCustomer.pincode) {
      return response.status(400).json({ message: 'Complete the delivery details with a valid email.' });
    }
    if (!['cod', 'simulated'].includes(paymentMethod)) return response.status(400).json({ message: 'Choose a demo payment option.' });
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) return response.status(400).json({ message: 'Your order must contain between 1 and 50 items.' });

    const productIds = [...new Set(items.map((item) => String(item?.productId ?? '')))];
    const products = await Product.find({ id: { $in: productIds } }).lean();
    const productById = new Map(products.map((product) => [product.id, product]));
    const orderItems = [];
    for (const item of items) {
      const product = productById.get(String(item?.productId ?? ''));
      const quantity = Number(item?.quantity);
      const size = String(item?.size ?? '');
      const color = String(item?.color ?? '');
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock
        || !product.availableSizes.includes(size) || !product.availableColors.includes(color)) {
        return response.status(400).json({ message: 'An item in your bag is no longer available. Please review your bag.' });
      }
      orderItems.push({ productId: product.id, name: product.name, brand: product.brand, size, color, quantity, unitPrice: product.price });
    }

    const subtotal = orderItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const deliveryFee = subtotal > 999 ? 0 : 99;
    const reference = `TR-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString('hex').toUpperCase()}`;
    const user = await User.findByIdAndUpdate(request.userId, { $set: { savedAddress: {
      phone: normalizedCustomer.phone,
      address: normalizedCustomer.address,
      apartment: normalizedCustomer.apartment,
      city: normalizedCustomer.city,
      state: normalizedCustomer.state,
      pincode: normalizedCustomer.pincode,
    } } }, { new: true });
    if (!user) return response.status(401).json({ message: 'Please sign in again.' });
    const order = await Order.create({
      userId: request.userId,
      reference,
      customer: normalizedCustomer,
      items: orderItems,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      paymentMethod,
      paymentStatus: 'not_processed',
      status: 'demo_placed',
    });
    response.status(201).json({ order: { reference: order.reference, total: order.total, status: order.status, createdAt: order.createdAt } });
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  console.error('API request failed:', error.message);
  response.status(500).json({ message: 'The server could not complete this request.' });
});

if (!mongoUri) {
  console.error('MONGODB_URI is missing. Set it in your local .env file.');
  process.exit(1);
}
if (!jwtSecret || jwtSecret.length < 32) {
  console.error('JWT_SECRET must be set to at least 32 characters in your local .env file.');
  process.exit(1);
}

mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
  .then(async () => {
    await Promise.all([User.init(), Product.init(), Order.init()]);
    app.listen(port, () => console.log(`Trendora API listening on http://localhost:${port}`));
  })
  .catch((error) => {
    console.error('Could not connect to MongoDB:', error.message);
    process.exit(1);
  });
