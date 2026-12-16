# Northstar Market — SkillNexis Week 4 Capstone

A responsive MERN e-commerce capstone project covering product browsing, account authentication, shopping cart, order management and an admin dashboard.

## Week 4 requirements covered

- React frontend integrated with Node.js/Express backend using Axios.
- Signup/login with hashed passwords and JWT authentication.
- Product listing, category filters and search.
- Shopping cart with quantity controls and subtotal.
- Checkout and order creation stored in MongoDB.
- Customer order history.
- Admin product create, edit and delete controls.
- Admin order listing and status management.
- Responsive UI and deployment configuration for Vercel + Render + MongoDB Atlas.

## Prerequisites

- Node.js 18 or newer
- MongoDB local installation or MongoDB Atlas account

## Run locally

1. In the project root, copy `.env.example` to `.env`.
2. Set `MONGODB_URI` to your local or Atlas connection string.
3. Set a long random `JWT_SECRET`.
4. Set `ADMIN_EMAIL` to the email address that should receive admin access.
5. Install packages: `npm install`
6. Seed sample products: `npm run seed`
7. Start frontend and backend: `npm run dev`

Frontend: http://localhost:5173  
Backend health check: http://localhost:5000/api/health

The first user registering with the email configured in `ADMIN_EMAIL` receives the admin role. Keep that email private and do not expose `.env`.

## Main API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | User | Current account |
| GET | `/api/products` | Public | List/search/filter products |
| GET | `/api/products/:id` | Public | Product details |
| POST | `/api/products` | Admin | Create product |
| PATCH | `/api/products/:id` | Admin | Edit product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/orders` | User | Place order |
| GET | `/api/orders/mine` | User | Own order history |
| GET | `/api/orders` | Admin | All orders |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |

Protected endpoints require `Authorization: Bearer YOUR_JWT_TOKEN`.

## Deployment

### 1. MongoDB Atlas
- Create a cluster and database user.
- Add the deployment provider's network access according to your security requirements.
- Copy the Atlas connection string.
- Use it as `MONGODB_URI` in Render environment variables.

### 2. Deploy backend on Render
- Push this project to GitHub.
- Create a new Render Web Service connected to the repository.
- Build command: `npm install`
- Start command: `npm start`
- Add environment variables:
  - `MONGODB_URI`: Atlas connection string
  - `JWT_SECRET`: long random secret
  - `CLIENT_URL`: deployed Vercel frontend origin
  - `ADMIN_EMAIL`: intended admin account email
- Deploy and verify `/api/health`.

### 3. Deploy frontend on Vercel
- Import the same GitHub repository into Vercel.
- Set root directory to `client`.
- Framework preset: Vite.
- Build command: `npm run build`
- Output directory: `dist`
- Add environment variable `VITE_API_URL` with the Render API URL plus `/api`, for example `https://your-api.onrender.com/api`.
- Deploy.

### 4. Connect frontend and backend
- Set Render `CLIENT_URL` to the exact Vercel deployment origin, without a trailing slash.
- Redeploy the backend after changing environment variables.
- Test registration, login, product browsing, cart and checkout on the live frontend.

The root `render.yaml` and `vercel.json` are included as deployment references. Depending on dashboard configuration, set the Vercel project root directory to `client` and use its `dist` output directory.

## Testing checklist

- [ ] Register a customer account and log in.
- [ ] Browse products and search by name.
- [ ] Filter by category.
- [ ] Add products to cart and change quantities.
- [ ] Complete checkout with a shipping address.
- [ ] Confirm order appears in My Orders.
- [ ] Register/login with the configured admin email.
- [ ] Add, edit and delete a product from Admin.
- [ ] Change an order status from Admin.
- [ ] Test the deployed frontend against the deployed API.

## Folder structure

```text
SkillNexis_Week4_Ecommerce/
  client/
    src/
      components/
      context/
      pages/
      api.js
      App.jsx
      main.jsx
      style.css
    index.html
    vite.config.js
  server/
    src/
      config/
      middleware/
      models/
      routes/
    server.js
    seed.js
  .env.example
  .gitignore
  package.json
  README.md
  render.yaml
  vercel.json
```

## Important notes

- Never commit `.env`, passwords, JWT secrets or database credentials.
- Payment gateway integration is intentionally not included; checkout creates a recorded order without collecting payment.
- For production, add rate limiting, stronger validation, secure cookie/token strategy, image hosting, inventory reservation/rollback handling, order cancellation rules and monitoring.
- MongoDB transactions used during order placement require a replica set; MongoDB Atlas supports this. A standalone local MongoDB server may need replica-set configuration for checkout transactions.
