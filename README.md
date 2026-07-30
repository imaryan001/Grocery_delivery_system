# FreshCart — Online Grocery Delivery System 

Full-stack grocery delivery web app.
**Frontend:** HTML, CSS, JavaScript (vanilla, no framework)
**Backend:** Node.js, Express.js
**Database:** MongoDB (Mongoose) 

This follows the same 13-step build plan as the sticky-note roadmap, adapted from PHP/MySQL to the MERN-style stack (Node/Express/MongoDB) you use.

---

## Folder Structure

```
grocery-delivery-system/
├── server.js                 # Express app entry point
├── seed.js                   # Creates admin user + sample data
├── .env.example               # Copy to .env and fill in
├── package.json
├── config/
│   └── db.js                 # MongoDB connection
├── models/                   # Mongoose schemas (users, categories, products, cart, orders)
│   ├── User.js
│   ├── Category.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js              # covers order_items, payments, delivery too
├── middleware/
│   └── auth.js               # session auth guards (isAuthenticated, isAdmin, isDelivery)
├── routes/
│   ├── authRoutes.js         # register, login, logout, session check
│   ├── productRoutes.js      # browse, search, filter, admin CRUD
│   ├── cartRoutes.js         # add/update/remove cart items
│   ├── orderRoutes.js        # checkout, payment, order history
│   └── adminRoutes.js        # categories/products/orders/users/delivery management
└── public/                   # static frontend
    ├── index.html             # Step 4: Browse & Search
    ├── login.html              # Step 3
    ├── register.html           # Step 3
    ├── cart.html                # Step 5
    ├── checkout.html            # Step 6 & 7
    ├── order-confirmation.html  # Step 8
    ├── my-orders.html
    ├── admin.html                # Step 9 & 10
    ├── css/style.css
    └── js/common.js
```

---

## STEP 0 — Before Coding

1. Install [Node.js](https://nodejs.org) (v18+) and [MongoDB Community Server](https://www.mongodb.com/try/download/community) (or use a free MongoDB Atlas cluster instead of installing locally).
2. Start MongoDB:
   - Local install: `mongod` (or it runs as a service automatically)
   - Atlas: just copy your connection string, no local start needed.
3. Open this project folder in VS Code.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Create your `.env` file:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env`:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/grocery_db
   SESSION_SECRET=any_random_long_string
   ```
   (If using Atlas, paste your Atlas connection string instead of the local URI.)

---

## STEP 1 & 2 — Database Setup & Connection

No manual table creation needed — Mongoose creates collections automatically the first time data is inserted, based on the schemas in `/models`.

Run the seed script once to create the database, an admin account, and sample products:

```bash
node seed.js
```

This creates:
- Admin login → **email:** `admin@freshcart.com` **password:** `Admin@123`
- 5 categories (Fruits & Vegetables, Dairy & Bakery, Grains & Staples, Beverages, Snacks)
- 10 sample products

---

## Running the Project

```bash
npm start
```

Visit **http://localhost:5000**

For auto-restart during development:
```bash
npm run dev
```

---

## STEP 3 — User Registration & Login
`routes/authRoutes.js` + `public/register.html` / `login.html`
- Passwords hashed with bcrypt before saving.
- On login, `express-session` starts a session (stored in MongoDB via `connect-mongo`) — this is the Node.js equivalent of PHP's `$_SESSION`.

## STEP 4 — Browse & Search Products
`routes/productRoutes.js` + `public/index.html`
- `GET /api/products?search=term&category=id` — search uses a case-insensitive regex (equivalent to SQL `LIKE`), filterable by category.

## STEP 5 — Cart Management
`routes/cartRoutes.js` + `public/cart.html`
- Add / update quantity / remove items, live total calculation.

## STEP 6 & 7 — Checkout & Payment
`routes/orderRoutes.js` + `public/checkout.html`
- COD → order placed instantly.
- Online → this demo generates a mock `transactionId`; swap in real Razorpay/PayPal server-side verification before going live (see `checkout()` in `orderRoutes.js`).

## STEP 8 — Order Confirmation
`public/order-confirmation.html` — shows order summary, payment status, and a visual status tracker (Placed → Packed → Shipped → Delivered).

## STEP 9 — Admin Panel
`routes/adminRoutes.js` + `public/admin.html`
- Manage categories, products, orders (update status), and users.
- Only accessible to users with `role: "admin"` (enforced by `isAdmin` middleware).

## STEP 10 — Delivery Management
- Orders have a `deliveryPerson` field an admin can assign.
- `PUT /api/admin/orders/:id/assign` and delivery-role routes (`/api/admin/delivery/...`) let a delivery account update shipment status. To create a delivery-role account, register normally then update that user's `role` to `"delivery"` directly in MongoDB (or extend the admin UI).

---

## STEP 11 — Testing Checklist

- [ ] Register a new user, confirm login works and session persists on refresh
- [ ] Search products, filter by category
- [ ] Add to cart, update quantity, remove item, confirm total recalculates
- [ ] Checkout with COD and with Online payment
- [ ] Confirm order appears in "My Orders" with correct status
- [ ] Log in as admin, add/delete a product and category
- [ ] Update an order's status and confirm it reflects on the customer's order page
- [ ] Test on Chrome, Firefox, and mobile screen size

## STEP 12 — Final Check Before Deployment

- Remove `console.log` debug statements you added during development
- Never commit your real `.env` file (already listed in `.gitignore`)
- All inputs are validated server-side (required fields, existence checks) — double check any custom fields you add
- Take a MongoDB backup: `mongodump --uri="your_mongo_uri" --out=./backup`

## STEP 13 — Deployment

1. Push code to GitHub (excluding `.env` and `node_modules`).
2. Backend hosting: [Render](https://render.com), [Railway](https://railway.app), or a VPS. Set environment variables (`MONGO_URI`, `SESSION_SECRET`, `PORT`) in the host's dashboard.
3. Database: use a MongoDB Atlas cluster in production (free tier is enough for a college project) instead of local MongoDB.
4. Since this is a single Express app serving both API and static frontend, one deployment handles everything — no separate frontend hosting needed.
5. After deploying, re-run `node seed.js` once against the production database (or run it locally pointed at the Atlas URI) to create the admin account.
6. Test the live URL end-to-end using the Step 11 checklist.

---

## Important Notes

- Keep `.env` out of version control — it holds your DB credentials and session secret.
- Always validate user input (already done server-side in the routes; extend as you add fields).
- Take regular MongoDB backups if you add real customer data.
- Test after every module you add, not just at the end.
