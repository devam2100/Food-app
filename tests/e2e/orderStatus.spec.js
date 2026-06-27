import { test, expect } from '@playwright/test';

const BASE_ORDER = {
  success: true,
  data: {
    orderId: 'ORD-TEST-12345',
    status: 'Order Received',
    totalAmount: 27.98,
    customer: { name: 'Rahul Sharma', phone: '987****210', address: '123 Main Street, Mumbai 400058' },
    items: [
      { name: 'Margherita Pizza', price: 12.99, quantity: 1, subtotal: 12.99 },
      { name: 'Classic Cheeseburger', price: 10.99, quantity: 1, subtotal: 10.99 },
    ],
    statusHistory: [
      { status: 'Order Received', timestamp: new Date().toISOString(), message: 'Your order has been received and confirmed.' },
    ],
    deliveryInstructions: 'Ring the bell twice',
    estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
};

const mockOrder = (page, orderId, overrides = {}) => {
  return page.route(`**/api/orders/${orderId}`, route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ...BASE_ORDER,
        data: { ...BASE_ORDER.data, orderId, ...overrides },
      }),
    });
  });
};

test.describe('Order Status — Display', () => {
  test.beforeEach(async ({ page }) => {
    await mockOrder(page, 'ORD-TEST-12345');
    await page.goto('/order/ORD-TEST-12345');
    await page.getByTestId('order-status').waitFor({ timeout: 10000 });
  });

  test('should display Track Your Order heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Track Your Order');
  });

  test('should display order ID', async ({ page }) => {
    await expect(page.getByTestId('order-id')).toContainText('ORD-TEST-12345');
  });

  test('should display status badge', async ({ page }) => {
    await expect(page.getByTestId('order-status')).toContainText('Order Received');
  });

  test('should display order tracker', async ({ page }) => {
    await expect(page.getByTestId('order-tracker')).toBeVisible();
  });

  test('should display status message', async ({ page }) => {
    await expect(page.getByTestId('status-message')).toContainText('received and confirmed');
  });

  test('should display all ordered items', async ({ page }) => {
    await expect(page.getByTestId('order-status')).toContainText('Margherita Pizza');
    await expect(page.getByTestId('order-status')).toContainText('Classic Cheeseburger');
  });

  test('should display total amount', async ({ page }) => {
    await expect(page.getByTestId('order-total')).toContainText('27.98');
  });

  test('should display customer name', async ({ page }) => {
    await expect(page.getByTestId('order-status')).toContainText('Rahul Sharma');
  });

  test('should display masked phone', async ({ page }) => {
    await expect(page.getByTestId('order-status')).toContainText('987****210');
  });

  test('should display delivery address', async ({ page }) => {
    await expect(page.getByTestId('order-status')).toContainText('Mumbai');
  });

  test('should display delivery instructions', async ({ page }) => {
    await expect(page.getByTestId('order-status')).toContainText('Ring the bell twice');
  });

  test('should show live tracking indicator', async ({ page }) => {
    await expect(page.getByTestId('polling-indicator')).toBeVisible();
  });

  test('should show Order More Food button', async ({ page }) => {
    await expect(page.getByTestId('order-more-btn')).toBeVisible();
  });
});

test.describe('Order Status — Status Progression', () => {
  test('should show Preparing status', async ({ page }) => {
    await mockOrder(page, 'ORD-PREP-001', {
      status: 'Preparing',
      statusHistory: [
        { status: 'Order Received', timestamp: new Date().toISOString(), message: 'Confirmed.' },
        { status: 'Preparing', timestamp: new Date().toISOString(), message: 'In kitchen.' },
      ],
    });
    await page.goto('/order/ORD-PREP-001');
    await page.getByTestId('order-status').waitFor({ timeout: 10000 });
    await expect(page.getByTestId('order-status')).toContainText('Preparing');
    await expect(page.getByTestId('order-tracker')).toBeVisible();
  });

  test('should show Out for Delivery status', async ({ page }) => {
    await mockOrder(page, 'ORD-OFD-001', {
      status: 'Out for Delivery',
      statusHistory: [
        { status: 'Order Received', timestamp: new Date().toISOString(), message: '' },
        { status: 'Preparing', timestamp: new Date().toISOString(), message: '' },
        { status: 'Out for Delivery', timestamp: new Date().toISOString(), message: 'On the way!' },
      ],
    });
    await page.goto('/order/ORD-OFD-001');
    await page.getByTestId('order-status').waitFor({ timeout: 10000 });
    await expect(page.getByTestId('order-status')).toContainText('Out for Delivery');
  });

  test('should show Delivered banner', async ({ page }) => {
    await mockOrder(page, 'ORD-DONE-001', {
      status: 'Delivered',
      statusHistory: [
        { status: 'Order Received', timestamp: new Date().toISOString(), message: '' },
        { status: 'Preparing', timestamp: new Date().toISOString(), message: '' },
        { status: 'Out for Delivery', timestamp: new Date().toISOString(), message: '' },
        { status: 'Delivered', timestamp: new Date().toISOString(), message: 'Enjoy your meal!' },
      ],
    });
    await page.goto('/order/ORD-DONE-001');
    await expect(page.getByTestId('delivered-banner')).toBeVisible({ timeout: 10000 });
  });

  test('should hide live tracking when delivered', async ({ page }) => {
    await mockOrder(page, 'ORD-DONE-002', {
      status: 'Delivered',
      statusHistory: [{ status: 'Delivered', timestamp: new Date().toISOString(), message: '' }],
    });
    await page.goto('/order/ORD-DONE-002');
    await page.getByTestId('order-status').waitFor({ timeout: 10000 });
    await expect(page.getByTestId('polling-indicator')).not.toBeVisible();
  });

  test('should show cancelled tracker', async ({ page }) => {
    await mockOrder(page, 'ORD-CANCEL-001', {
      status: 'Cancelled',
      statusHistory: [
        { status: 'Order Received', timestamp: new Date().toISOString(), message: '' },
        { status: 'Cancelled', timestamp: new Date().toISOString(), message: 'Cancelled.' },
      ],
    });
    await page.goto('/order/ORD-CANCEL-001');
    await page.getByTestId('order-status').waitFor({ timeout: 10000 });
    await expect(page.getByTestId('order-tracker-cancelled')).toBeVisible();
  });
});

test.describe('Order Status — Error & Navigation', () => {
  test('should show error when order not found', async ({ page }) => {
    await page.route('**/api/orders/ORD-INVALID', route => {
      route.fulfill({ status: 404, contentType: 'application/json', body: JSON.stringify({ success: false, message: 'Order not found' }) });
    });
    await page.goto('/order/ORD-INVALID');
    await expect(page.getByTestId('order-error')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('Order Not Found')).toBeVisible();
  });

  test('should navigate to menu from Order More button', async ({ page }) => {
    await mockOrder(page, 'ORD-NAV-001');
    await page.goto('/order/ORD-NAV-001');
    await page.getByTestId('order-more-btn').click({ timeout: 10000 });
    await expect(page).toHaveURL('/');
  });
});

test.describe('Order Status — Real-time Polling', () => {
  test('should poll for updates every 5 seconds', async ({ page }) => {
    let callCount = 0;
    await page.route('**/api/orders/ORD-POLL-001', route => {
      callCount++;
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(BASE_ORDER) });
    });
    await page.goto('/order/ORD-POLL-001');
    await page.getByTestId('order-status').waitFor({ timeout: 10000 });
    const initial = callCount;
    await page.waitForTimeout(6000);
    expect(callCount).toBeGreaterThan(initial);
  });
});
