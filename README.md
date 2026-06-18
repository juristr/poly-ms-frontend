# poly-ms-frontend

> **Polygraph session:** [impl-cancel-order](https://snapshot.app.trypolygraph.com/orgs/69d94d95f9de2b9cbf80f6c5/sessions/impl-cancel-order-568d33ca) — cross-repo coordination for the PolyShop services.

The web-shop frontend for **PolyShop**, a 5-service Fastify microservices demo.

Built with React 19, Vite 7, TypeScript, Tailwind CSS v4 (via the Vite plugin)
and the [`@juristr/tusky-design`](https://www.npmjs.com/package/@juristr/tusky-design)
component library. Data fetching is plain `fetch` — no axios/react-query/SWR and
no state-management library.

> This frontend talks **only** to the API gateway at `VITE_API_URL`
> (default `http://localhost:3000`). It never calls individual microservices
> directly — every request goes to `${VITE_API_URL}/api/...`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

Configure the gateway origin via `.env` (copied from `.env.example`):

```
VITE_API_URL=http://localhost:3000
```

## Scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start Vite dev server on port 5173.  |
| `npm run build`   | Type-check (`tsc -b`) + Vite build.  |
| `npm run preview` | Preview the production build.        |
| `npm test`        | Run the Vitest suite once.           |

## Routes

| Path             | Page              | Notes                                       |
| ---------------- | ----------------- | ------------------------------------------- |
| `/`              | HomePage          | Product grid + category filter.             |
| `/products/:id`  | ProductDetailPage | Product detail + add to cart.               |
| `/cart`          | CartPage          | Line items, remove, total, checkout button. |
| `/checkout`      | CheckoutPage      | Requires login; places order + confirms.    |
| `/login`         | LoginPage         | Prefilled with seeded demo credentials.     |

## API contract (all via the gateway)

- **Products** — `GET /api/products?category=`, `GET /api/products/:id`
- **Cart** — `GET /api/cart`, `POST /api/cart/items`, `DELETE /api/cart/items/:productId`
  (header `x-cart-id: <uuid>` generated once and persisted in `localStorage`)
- **Auth** — `POST /api/auth/login` → `{ token, user }`; token stored in
  `localStorage` and sent as `Authorization: Bearer <token>`
- **Checkout / orders** — `POST /api/checkout` (with `x-cart-id` + bearer),
  `GET /api/orders` (with bearer)

### Seeded demo logins

- `customer@poly.shop` / `password`
- `admin@poly.shop` / `password`

## Structure

```
src/
  app.tsx              # root component + router
  main.tsx             # React DOM entry
  styles.css           # Tailwind import + keyframes
  components/          # ProductCard, ProductGrid, ProductDetail, Navbar, Footer
  pages/               # HomePage, ProductDetailPage, CartPage, CheckoutPage, LoginPage
  lib/                 # data-access-*.ts (all API calls), types, cart context
```
