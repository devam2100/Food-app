import { test, expect } from '@playwright/test';

const addItemAndGoToCheckout = async (page) => {
  await page.goto('/');
  await page.getByTestId('menu-grid').waitFor({ timeout: 10000 });
  await page.locator('[data-testid^="add-to-cart-"]').first().click();
  await page.goto('/checkout');
  await expect(page.getByTestId('checkout-page')).toBeVisible();
};

test.describe('Checkout — UI', () => {
  test.beforeEach(async ({ page }) => {
    await addItemAndGoToCheckout(page);
  });

  test('should display checkout heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Checkout');
  });

  test('should display order summary', async ({ page }) => {
    await expect(page.getByTestId('cart-summary')).toBeVisible();
  });

  test('should display all form fields', async ({ page }) => {
    await expect(page.getByTestId('name')).toBeVisible();
    await expect(page.getByTestId('phone')).toBeVisible();
    await expect(page.getByTestId('address')).toBeVisible();
    await expect(page.getByTestId('deliveryInstructions')).toBeVisible();
  });

  test('should display Place Order button', async ({ page }) => {
    await expect(page.getByTestId('place-order-btn')).toBeVisible();
  });

  test('should show security/encryption note', async ({ page }) => {
    await expect(page.getByText(/encrypted/i)).toBeVisible();
  });

  test('should show Back to Menu button', async ({ page }) => {
    await expect(page.getByText(/back to menu/i)).toBeVisible();
  });

  test('should redirect to home when back button clicked', async ({ page }) => {
    await page.getByText(/back to menu/i).click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('Checkout — Validation', () => {
  test.beforeEach(async ({ page }) => {
    await addItemAndGoToCheckout(page);
  });

  test('should show all errors on empty submit', async ({ page }) => {
    await page.getByTestId('place-order-btn').click();
    await expect(page.getByText('Full name is required')).toBeVisible();
    await expect(page.getByText('Phone number is required')).toBeVisible();
    await expect(page.getByText('Delivery address is required')).toBeVisible();
  });

  test('should validate name with numbers', async ({ page }) => {
    await page.getByTestId('name').fill('John123');
    await page.getByTestId('name').blur();
    await expect(page.getByText(/letters and spaces/i)).toBeVisible();
  });

  test('should validate name too short', async ({ page }) => {
    await page.getByTestId('name').fill('A');
    await page.getByTestId('name').blur();
    await expect(page.getByText(/at least 2 characters/i)).toBeVisible();
  });

  test('should validate invalid phone number', async ({ page }) => {
    await page.getByTestId('phone').fill('12345');
    await page.getByTestId('phone').blur();
    await expect(page.getByText(/valid.*mobile/i)).toBeVisible();
  });

  test('should accept valid phone starting with 9', async ({ page }) => {
    await page.getByTestId('phone').fill('9876543210');
    await page.getByTestId('phone').blur();
    await expect(page.getByText(/valid.*mobile/i)).not.toBeVisible();
  });

  test('should accept valid phone starting with 6', async ({ page }) => {
    await page.getByTestId('phone').fill('6789012345');
    await page.getByTestId('phone').blur();
    await expect(page.getByText(/valid.*mobile/i)).not.toBeVisible();
  });

  test('should accept +91 prefix', async ({ page }) => {
    await page.getByTestId('phone').fill('+919876543210');
    await page.getByTestId('phone').blur();
    await expect(page.getByText(/valid.*mobile/i)).not.toBeVisible();
  });

  test('should validate address too short', async ({ page }) => {
    await page.getByTestId('address').fill('Short');
    await page.getByTestId('address').blur();
    await expect(page.getByText(/at least 10 characters/i)).toBeVisible();
  });

  test('should clear error on valid input', async ({ page }) => {
    await page.getByTestId('name').fill('A');
    await page.getByTestId('name').blur();
    await expect(page.getByText(/at least 2 characters/i)).toBeVisible();
    await page.getByTestId('name').fill('Rahul Sharma');
    await page.getByTestId('name').blur();
    await expect(page.getByText(/at least 2 characters/i)).not.toBeVisible();
  });

  test('should show empty cart page when cart is empty', async ({ page }) => {
    await page.goto('/checkout');
    await expect(page.getByTestId('empty-cart-page')).toBeVisible();
  });
});

test.describe('Checkout — Order Placement', () => {
  test('should place order successfully with valid data', async ({ page }) => {
    await page.route('**/api/orders', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify({
            success: true,
            data: {
              orderId: 'ORD-TEST-001',
              status: 'Order Received',
              totalAmount: 12.99,
              estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
              createdAt: new Date().toISOString(),
            },
          }),
        });
      } else { await route.continue(); }
    });

    await addItemAndGoToCheckout(page);
    await page.getByTestId('name').fill('Rahul Sharma');
    await page.getByTestId('phone').fill('9876543210');
    await page.getByTestId('address').fill('123 Main Street, Andheri West, Mumbai 400058');
    await page.getByTestId('place-order-btn').click();
    await expect(page).toHaveURL('/order/ORD-TEST-001', { timeout: 10000 });
  });

  test('should show loading spinner while placing order', async ({ page }) => {
    let resolve;
    const hold = new Promise(r => { resolve = r; });

    await page.route('**/api/orders', async (route) => {
      if (route.request().method() === 'POST') {
        await hold;
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify({ success: true, data: { orderId: 'ORD-X', status: 'Order Received', totalAmount: 10, createdAt: new Date().toISOString(), estimatedDeliveryTime: new Date().toISOString() } }),
        });
      } else { await route.continue(); }
    });

    await addItemAndGoToCheckout(page);
    await page.getByTestId('name').fill('Test User');
    await page.getByTestId('phone').fill('9876543210');
    await page.getByTestId('address').fill('123 Test Road, Test City, 400001');
    await page.getByTestId('place-order-btn').click();
    await expect(page.getByTestId('place-order-btn')).toBeDisabled();
    resolve();
  });

  test('should show error banner on API failure', async ({ page }) => {
    await page.route('**/api/orders', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Server error' }),
        });
      } else { await route.continue(); }
    });

    await addItemAndGoToCheckout(page);
    await page.getByTestId('name').fill('Test User');
    await page.getByTestId('phone').fill('9876543210');
    await page.getByTestId('address').fill('123 Test Road, Test City, 400001');
    await page.getByTestId('place-order-btn').click();
    await expect(page.getByTestId('checkout-error')).toBeVisible({ timeout: 8000 });
  });
});
