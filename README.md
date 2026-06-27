# FoodDash — Frontend

> React + Vite food delivery SPA. Bold & colourful Swiggy/Zomato-style UI with menu, cart, checkout, and live order tracking.

---

## Tech Stack

| Category     | Technology                        |
|--------------|-----------------------------------|
| Framework    | React 18 (functional components)  |
| Build Tool   | Vite 5                            |
| Routing      | React Router DOM v6               |
| HTTP Client  | Axios                             |
| Styling      | CSS Modules + Mulish Google Font  |
| Encryption   | CryptoJS (AES client-side)        |
| Testing      | Playwright E2E                    |

---

## Project Structure

```
frontend/
├── index.html
├── vite.config.js
├── playwright.config.js
├── src/
│   ├── main.jsx                          # Entry point (Providers)
│   ├── App.jsx                           # Router setup
│   ├── styles/global.css                 # CSS variables, Mulish font, reset
│   ├── context/
│   │   └── CartContext.jsx               # Cart state (useReducer)
│   ├── hooks/
│   │   ├── useOrder.js                   # Order polling every 5s
│   │   └── useMenuPagination.js          # Paginated menu fetching
│   ├── services/
│   │   └── api.js                        # Axios instance + menuService + orderService
│   ├── utils/
│   │   ├── crypto.js                     # CryptoJS AES encrypt/decrypt/mask
│   │   └── validators.js                 # Strong form validation
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/                   # Reusable button (variants + loading)
│   │   │   ├── Input/                    # Reusable input/textarea with errors
│   │   │   ├── Loader/                   # Spinner (sm/md/lg)
│   │   │   ├── Badge/                    # Status badge (auto colour)
│   │   │   └── Toast/                    # Toast notifications
│   │   ├── Navbar/                       # Sticky navbar with live cart total
│   │   ├── Menu/
│   │   │   ├── MenuList/                 # Grid + search + category + pagination
│   │   │   ├── MenuItem/                 # Food card with qty control
│   │   │   └── FoodDetailModal/          # Detail modal (image, desc, ingredients, cart)
│   │   ├── Cart/
│   │   │   ├── CartItem/                 # Cart row with qty +/−
│   │   │   ├── CartSummary/              # Subtotal, delivery fee, total
│   │   │   └── CartSidebar/              # Slide-in cart drawer
│   │   ├── Checkout/
│   │   │   └── CheckoutForm/             # Delivery form with inline validation
│   │   └── Order/
│   │       ├── OrderTracker/             # 4-step animated progress bar
│   │       └── OrderStatus/              # Full order detail view
│   └── pages/
│       ├── Home/                         # Menu + floating cart bar
│       ├── CheckoutPage/                 # Checkout layout
│       └── OrderStatusPage/              # Live order tracking
└── tests/
    └── e2e/
        ├── menu.spec.js                  # 22 tests — menu, pagination, modal, ingredients
        ├── cart.spec.js                  # 17 tests — cart CRUD, modal add-to-cart
        ├── checkout.spec.js              # 16 tests — validation, order placement
        └── orderStatus.spec.js           # 15 tests — status, polling, error states
```

---

## Getting Started

### 1. Install

```bash
cd frontend
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

```env
VITE_API_BASE_URL=http://localhost:4000/api
VITE_ENCRYPTION_KEY=foodapp_client_secret_key_2024
```

### 3. Start Dev Server

```bash
npm run dev    # → http://localhost:5173
```

### 4. Build for Production

```bash
npm run build
npm run preview
```

---

## Frontend Routes

| Path               | Page               | Description                                      |
|--------------------|--------------------|--------------------------------------------------|
| `/`                | Home               | Menu grid with search, category tabs, pagination |
| `/checkout`        | CheckoutPage       | Delivery form + order summary                    |
| `/order/:orderId`  | OrderStatusPage    | Live order tracking (polls every 5s)             |
| `*`                | Redirect → `/`     | Catch-all                                        |

---

## Key Features

### Pagination
- **6 items per page** in a **3-column grid**
- Page number buttons with `← Prev` / `Next →`
- Ellipsis (`...`) for large page counts
- Skeleton shimmer cards on each page load
- Resets to page 1 on category change
- `useMenuPagination` hook manages all state

### Food Detail Modal
- Click **image or name** on any card → modal opens
- Shows full description, rating, prep time, availability
- **Ingredients** displayed as pill tags
- Add to Cart / Qty control inside modal
- Closes on overlay click or `Escape` key

### Cart (Context-based)
- `useReducer` for predictable state
- Persists across page navigation
- Floating cart bar appears at bottom when cart has items
- Slide-in sidebar with qty controls and summary

### Real-time Order Tracking
- Polls `/api/orders/:orderId` every **5 seconds**
- 4-step animated progress tracker (Order Received → Preparing → Out for Delivery → Delivered)
- Stops polling when status is `Delivered` or `Cancelled`
- Status history timeline

---

## Component API

### `<Button>`
```jsx
<Button variant="primary|secondary|outline|ghost|danger"
        size="sm|md|lg"
        loading={false}
        fullWidth={false}
        type="button|submit">
  Label
</Button>
```

### `<Input>`
```jsx
<Input label="Full Name" name="name" type="text"
       value={val} onChange={fn} onBlur={fn}
       error="Error msg" required hint="Helper text"
       as="input|textarea" rows={3} />
```

### `useMenuPagination(category)`
```js
const { items, loading, error, page, pages, total, setPage } = useMenuPagination('All');
```

### `useOrder(orderId)`
```js
const { order, loading, error, refetch } = useOrder('ORD-ABC-001');
// polls every 5s automatically
```

### `useCart()`
```js
const { items, addItem, removeItem, updateQuantity, clearCart,
        totalItems, totalPrice, isInCart, getItemQuantity } = useCart();
```

---

## API Service

```js
// Menu
menuService.getAll({ page: 1, limit: 6, category: 'Pizza' })
menuService.getById('64abc123')

// Orders
orderService.place(orderData)
orderService.getById('ORD-LQ3B8K-AB12C')
orderService.getAll({ status: 'Preparing', page: 1 })
orderService.updateStatus('ORD-LQ3B8K-AB12C', 'Delivered')
```

---

## Validation Rules

| Field                  | Rules                                                    |
|------------------------|----------------------------------------------------------|
| `name`                 | Required · 2–50 chars · letters + spaces only            |
| `phone`                | Required · valid Indian mobile (+91 optional, 10 digits) |
| `address`              | Required · 10–200 chars                                  |
| `deliveryInstructions` | Optional · max 300 chars                                 |

Errors show inline per field on blur. Full validation runs on submit.

---

## Design System

**Font:** Mulish (Google Fonts) — weights 400, 500, 600, 700, 800, 900

### CSS Variables

| Variable         | Value     | Usage                      |
|------------------|-----------|----------------------------|
| `--orange`       | `#fc8019` | Primary — buttons, accents |
| `--orange-dark`  | `#e07010` | Hover states               |
| `--red`          | `#e23744` | Hero gradient, errors      |
| `--dark`         | `#282c3f` | Text, navbar               |
| `--grey`         | `#686b78` | Secondary text             |
| `--light-grey`   | `#f4f4f5` | Page background            |
| `--white`        | `#ffffff` | Cards, sidebar             |
| `--green`        | `#3d9b6d` | Success, delivered         |
| `--border`       | `#e8e8e8` | Borders, dividers          |

---

## Running Playwright Tests

```bash
# Install browsers (first time)
npx playwright install

# Run all tests headless
npm test

# Run with browser visible
npm run test:headed

# Interactive UI
npm run test:ui

# View HTML report
npm run test:report
```

> Both frontend (`npm run dev`) and backend must be running before tests.

### Test Coverage

| File                  | Tests | What is covered                                              |
|-----------------------|-------|--------------------------------------------------------------|
| `menu.spec.js`        | 22    | Menu load, 6 items/page, pagination, search, modal, ingredients |
| `cart.spec.js`        | 17    | Add/remove/qty, sidebar, clear, modal add-to-cart            |
| `checkout.spec.js`    | 16    | Form validation, order placement, error handling             |
| `orderStatus.spec.js` | 15    | Status display, progression, polling, error states           |

**Total: 70 test cases** across Chromium, Firefox, and Mobile Chrome.

---

## User Flow

```
1. Home (/)
   ├── Browse 6 items per page (3-column grid)
   ├── Click image/name → Food Detail Modal (ingredients, add to cart)
   ├── Filter by category or search
   ├── Paginate with ← Prev / 1 2 3 / Next →
   └── Add to cart → floating bottom bar appears
         │
         ▼
2. Cart Sidebar
   ├── Adjust quantities / remove items
   ├── See subtotal + delivery fee + total
   └── Proceed to Checkout
         │
         ▼
3. Checkout (/checkout)
   ├── Fill name, phone, address (validated on blur)
   ├── Phone & address encrypted before API call
   └── Place Order → redirected to tracking page
         │
         ▼
4. Order Tracking (/order/:orderId)
   ├── Live 4-step progress bar
   ├── Polls every 5s for status updates
   ├── Status history timeline
   └── Delivered → celebration banner
```

---

## Deployment

### Vercel (Frontend)
1. Import GitHub repo → set Root Directory to `frontend`
2. Add env vars: `VITE_API_BASE_URL`, `VITE_ENCRYPTION_KEY`
3. Deploy

### Scripts

| Script                | Description                          |
|-----------------------|--------------------------------------|
| `npm run dev`         | Dev server on port 5173              |
| `npm run build`       | Production build → `dist/`           |
| `npm run preview`     | Preview production build             |
| `npm test`            | Run Playwright tests (headless)      |
| `npm run test:headed` | Run with visible browser             |
| `npm run test:ui`     | Open Playwright interactive UI       |
| `npm run test:report` | Open last HTML test report           |
