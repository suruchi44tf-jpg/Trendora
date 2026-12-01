# Trendora

Trendora is a React/Vite fashion storefront with an Express API and MongoDB persistence for the product catalogue and demo orders. Checkout still simulates payment; it does not charge a card.

## Local setup

1. Install dependencies with `npm install`.
2. Install and start MongoDB locally, or create a MongoDB Atlas database.
3. Add `MONGODB_URI` and a private `JWT_SECRET` (at least 32 characters) to your existing `.env` file, or copy `.env.example` only if you do not have a `.env` yet. For Atlas, use its connection string for `MONGODB_URI`. Keep both values out of `VITE_` variables because Vite publishes those values to the browser.
4. Start the API in one terminal with `npm run server`.
5. In another terminal, seed the MongoDB product collection with `npm run seed`.
6. Start the storefront with `npm run dev` and open the URL Vite prints.

The Vite development server forwards `/api` requests to the API on port 5000. The API exposes sign-up, sign-in, account restore, saved account state, catalogue, and personal order history endpoints. Passwords are stored as salted scrypt hashes. Each account remembers its bag, wishlist, recently viewed products, saved delivery address, and orders. Checkout saves an order snapshot, calculates totals from the database catalogue, and records payment as `not_processed`.

The frontend can still display its bundled demo catalogue if the API is offline. Order submission requires the API and MongoDB to be running.
    
