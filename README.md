# FoodDash — Frontend

## Live URLs
```
Frontend  : https://food-app-frontend.vercel.app   (after Vercel deploy)
Backend   : https://food-app-backend-ryv4.onrender.com
```

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework (functional components + hooks) |
| Vite 5 | Build tool & dev server |
| React Router v6 | Client-side routing |
| Axios | HTTP requests |
| CSS Modules | Component-scoped styling |
| Mulish | Google Font (all weights) |
| CryptoJS | Client-side AES encryption |
| Playwright | E2E testing |

---

## Project Structure

```
frontend/
├── index.html
├── vite.config.js
├── playwright.config.js
├── .env                              # Production URLs (Vercel)
├── .env.local                        # Local dev URLs (localhost)
├── src/
│   ├── main.jsx                      # App entry point
│   ├── App.jsx                       # Routes setup
│   ├── styles/
│   │   └── global.css                # CSS variables, font, reset
│   ├── context/
│   │   └── CartContext.jsx           # Cart state (useReducer)
│   ├── hooks/
│   │   ├── useOrder.js               # Order polling (every 5s)
│   │   └── useMenuPagination.js      # Paginated menu fetching
│   ├── services/
│   │   └── api.js                    # Axios + menuService + orderService
│   ├── utils/
│   │   ├── crypto.js                 # CryptoJS encrypt/decrypt/mask
│   │   └── validators.js             # Form validation functions
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/               # Reusable button (5 variants)
│   │   │   ├── Input/                # Reusable input + textarea
│   │   │   ├── Loader/               # Spinner component
│   │   │   ├── Badge/                # Status badge (auto colour)
│   │   │   ├── Toast/                # Toast notifications
│   │   │   └── Skeleton/             # Shimmer skeleton loaders
│   │   ├── Navbar/                   # Sticky navbar + cart total
│   │   ├── Menu/
│   │   │   ├── MenuList/             # Grid + search + categories + pagination
│   │   │   ├── MenuItem/             # Food card + qty control
│   │   │   └── FoodDetailModal/      # Detail popup (desc + ingredients + cart)
│   │   ├── Cart/
│   │   │   ├── CartItem/             # Cart row with qty +/−
│   │   │   ├── CartSummary/          # Subtotal + delivery + total
│   │   │   └── CartSidebar/          # Slide-in cart drawer
│   │   ├── Checkout/
│   │   │   └── CheckoutForm/         # Delivery form + validation
│   │   └── Order/
│   │       ├── OrderTracker/         # 4-step animated progress bar
│   │       └── OrderStatus/          # Full order detail view
│   └── pages/
│       ├── Home/                     # Menu page + floating cart
│       ├── CheckoutPage/             # Checkout layout
│       └── OrderStatusPage/          # Live order tracking
└── tests/
    └── e2e/
        ├── menu.spec.js              # 22 tests
        ├── cart.spec.js              # 17 tests
        ├── checkout.spec.js          # 16 tests
        └── orderStatus.spec.js       # 15 tests
```

---

## All Frontend Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Home | Menu grid with search, filters, pagination |
| `/checkout` | CheckoutPage | Delivery form + order summary |
| `/order/:orderId` | OrderStatusPage | Live order tracking (polls every 5s) |
| `*` | Redirect → `/` | Catch-all |

---

## Environment Variables

| Variable | Local (.env.local) | Production (.env) |
|----------|-------------------|-------------------|
| `VITE_API_BASE_URL` | `http://localhost:4000/api` | `https://food-app-backend-ryv4.onrender.com/api` |
| `VITE_ENCRYPTION_KEY` | `foodapp_client_secret_key_2024` | `foodapp_client_secret_key_2024` |

> Vite uses `.env.local` in development and `.env` in production build automatically.

---

## Key Features

### 1. Menu Display
- 32 food items across 8 categories
- 6 items per page in a 3-column grid
- Skeleton shimmer loader while fetching
- Search by name or description
- Category filter tabs with emoji icons

### 2. Pagination
- Page number buttons (1, 2, 3...)
- `← Prev` / `Next →` navigation
- Ellipsis (`...`) for large page counts
- Resets to page 1 on category change
- Scrolls to top on page change

### 3. Food Detail Modal
- Click image or name → modal opens
- Full description, rating, prep time
- Ingredients shown as pill tags (with count)
- Add to Cart / Qty control inside modal
- Closes on overlay click or `Escape` key

### 4. Cart Management
- Global state via React Context + useReducer
- Floating cart bar at bottom of screen
- Slide-in cart sidebar
- Qty increase/decrease per item
- Free delivery banner (above ₹30)
- Cart persists across pages

### 5. Checkout & Validation
- Real-time validation on field blur
- Full validation on form submit
- Errors clear when field is corrected
- Phone & address encrypted (CryptoJS) before API call
- Loading state on submit button

### 6. Order Tracking
- Auto-polls backend every 5 seconds
- 4-step animated tracker (received → preparing → delivery → delivered)
- Stops polling when delivered or cancelled
- Status history timeline
- Skeleton loader while fetching
- Celebration banner on delivery

### 7. Security
- AES-256-CBC encryption on sensitive data
- Strong server-side + client-side validation
- Rate limiting, XSS protection, NoSQL injection prevention
- Payload size limit (10kb)

---

## Reusable Components

### Button
```jsx
<Button variant="primary|secondary|outline|ghost|danger"
        size="sm|md|lg"
        loading={false}
        fullWidth={false}
        type="button|submit">
  Label
</Button>
```

### Input
```jsx
<Input label="Full Name"
       name="name"
       type="text"
       value={val}
       onChange={fn}
       onBlur={fn}
       error="Error message"
       required
       hint="Helper text"
       as="input|textarea"
       rows={3} />
```

### Skeleton
```jsx
import Skeleton, { SkeletonCard, SkeletonText, SkeletonOrderStatus } from './Skeleton';

<Skeleton width="200px" height="16px" radius="4px" />
<SkeletonCard />            // Menu card shimmer
<SkeletonText lines={3} />  // Text block shimmer
<SkeletonOrderStatus />     // Order page shimmer
```

### Badge
```jsx
<Badge status="Order Received" size="lg" dot />
// Auto colours: received=blue, preparing=yellow,
//               delivery=orange, delivered=green, cancelled=red
```

---

## Custom Hooks

### useMenuPagination(category)
```js
const { items, loading, error, page, pages, total, setPage }
  = useMenuPagination('All');
// Fetches 6 items per page, resets on category change
```

### useOrder(orderId)
```js
const { order, loading, error, refetch }
  = useOrder('ORD-LQ3B8K-AB12C');
// Polls every 5 seconds, stops when delivered/cancelled
```

### useCart()
```js
const {
  items, addItem, removeItem,
  updateQuantity, clearCart,
  totalItems, totalPrice,
  isInCart, getItemQuantity
} = useCart();
```

---

## API Service

```js
// Menu
menuService.getAll({ page: 1, limit: 6, category: 'Pizza' })
menuService.getById('64abc123')
menuService.create(data)
menuService.update('64abc123', data)
menuService.remove('64abc123')

// Orders
orderService.place(orderData)
orderService.getById('ORD-LQ3B8K-AB12C')
orderService.getAll({ status: 'Preparing', page: 1 })
orderService.updateStatus('ORD-LQ3B8K-AB12C', 'Delivered')
```

---

## Form Validation Rules

| Field | Rules |
|-------|-------|
| `name` | Required · 2–50 chars · letters + spaces only |
| `phone` | Required · Indian mobile (+91 optional, starts 6–9, 10 digits) |
| `address` | Required · 10–200 chars |
| `deliveryInstructions` | Optional · max 300 chars |

---

## Design System

**Font:** Mulish — weights 400, 500, 600, 700, 800, 900

### CSS Variables

| Variable | Value | Usage |
|----------|-------|-------|
| `--orange` | `#fc8019` | Primary colour |
| `--orange-dark` | `#e07010` | Hover states |
| `--red` | `#e23744` | Hero gradient, errors |
| `--dark` | `#282c3f` | Text, navbar |
| `--grey` | `#686b78` | Secondary text |
| `--light-grey` | `#f4f4f5` | Page background |
| `--white` | `#ffffff` | Cards, surfaces |
| `--green` | `#3d9b6d` | Success, delivered |
| `--border` | `#e8e8e8` | Borders, dividers |

---

## Playwright Tests

### Run Tests
```bash
# Install browsers (first time only)
npx playwright install

# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# Interactive UI
npm run test:ui

# View HTML report
npm run test:report
```

### Test Coverage

| File | Tests | Coverage |
|------|-------|----------|
| `menu.spec.js` | 22 | Menu load, 6 items/page, pagination, search, modal, ingredients |
| `cart.spec.js` | 17 | Add/remove/qty, sidebar, clear cart, add from modal |
| `checkout.spec.js` | 16 | Form validation, order placement, error handling |
| `orderStatus.spec.js` | 15 | Status display, progression, polling, error states |

**Total: 70 test cases** across Chromium, Firefox, Mobile Chrome

---

## User Flow

```
Home Page (/)
├── Browse 32 items — 6 per page (3 columns)
├── Click image/name → Detail Modal
│   ├── See full description + ingredients
│   └── Add to Cart from modal
├── Filter by category (Pizza, Burger, Sushi...)
├── Search by name or description
├── Paginate ← 1 2 3 4 5 6 →
└── Floating Cart Bar appears at bottom
      │
      ▼
Cart Sidebar
├── Adjust quantities
├── Remove items
├── See total + delivery fee
└── Proceed to Checkout
      │
      ▼
Checkout Page (/checkout)
├── Fill Name, Phone, Address
├── Real-time validation on each field
├── Data encrypted before sending
└── Place Order
      │
      ▼
Order Tracking (/order/:orderId)
├── 4-step animated progress bar
├── Live status (refreshes every 5s)
├── +30s  → Preparing
├── +2min → Out for Delivery
├── +5min → Delivered 🎉
└── Status history timeline
```

---

## Local Development

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

## Deployment (Vercel)

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Set Root Directory → `frontend`
4. Add env vars:
   - `VITE_API_BASE_URL` = `https://food-app-backend-ryv4.onrender.com/api`
   - `VITE_ENCRYPTION_KEY` = `foodapp_client_secret_key_2024`
5. Deploy

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server on `localhost:5173` |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |
| `npm test` | Run Playwright tests (headless) |
| `npm run test:headed` | Run with visible browser |
| `npm run test:ui` | Open Playwright interactive UI |
| `npm run test:report` | View last HTML report |
