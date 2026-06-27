import { test, expect } from '@playwright/test';

test.describe('Cart Operations', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('menu-grid').waitFor({ timeout: 10000 });
  });

  test('should show empty/disabled cart button in navbar initially', async ({ page }) => {
    const cartBtn = page.getByTestId('navbar-cart-btn');
    await expect(cartBtn).toBeVisible();
    await expect(cartBtn).toBeDisabled();
  });

  test('should add item to cart and show badge', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await expect(page.getByTestId('cart-count')).toHaveText('1');
  });

  test('should show floating cart bar after adding item', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await expect(page.getByTestId('floating-cart')).toBeVisible();
    await expect(page.getByTestId('floating-cart')).toContainText('1 item');
  });

  test('should switch to quantity control after adding to cart', async ({ page }) => {
    const itemEl = page.locator('[data-testid^="menu-item-"]').first();
    const itemId = (await itemEl.getAttribute('data-testid')).replace('menu-item-', '');
    await page.getByTestId(`add-to-cart-${itemId}`).click();
    await expect(page.getByTestId(`qty-control-${itemId}`)).toBeVisible();
    await expect(page.getByTestId(`qty-value-${itemId}`)).toHaveText('1');
  });

  test('should increase quantity with + button', async ({ page }) => {
    const itemEl = page.locator('[data-testid^="menu-item-"]').first();
    const itemId = (await itemEl.getAttribute('data-testid')).replace('menu-item-', '');
    await page.getByTestId(`add-to-cart-${itemId}`).click();
    await page.getByTestId(`qty-increase-${itemId}`).click();
    await expect(page.getByTestId(`qty-value-${itemId}`)).toHaveText('2');
    await expect(page.getByTestId('cart-count')).toHaveText('2');
  });

  test('should decrease quantity with - button', async ({ page }) => {
    const itemEl = page.locator('[data-testid^="menu-item-"]').first();
    const itemId = (await itemEl.getAttribute('data-testid')).replace('menu-item-', '');
    await page.getByTestId(`add-to-cart-${itemId}`).click();
    await page.getByTestId(`qty-increase-${itemId}`).click();
    await page.getByTestId(`qty-decrease-${itemId}`).click();
    await expect(page.getByTestId(`qty-value-${itemId}`)).toHaveText('1');
  });

  test('should remove item when quantity decreased to 0', async ({ page }) => {
    const itemEl = page.locator('[data-testid^="menu-item-"]').first();
    const itemId = (await itemEl.getAttribute('data-testid')).replace('menu-item-', '');
    await page.getByTestId(`add-to-cart-${itemId}`).click();
    await page.getByTestId(`qty-decrease-${itemId}`).click();
    await expect(page.getByTestId(`add-to-cart-${itemId}`)).toBeVisible();
    await expect(page.getByTestId('cart-count')).not.toBeVisible();
  });

  test('should add multiple items from different pages', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByTestId('menu-grid').waitFor({ timeout: 8000 });
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await expect(page.getByTestId('cart-count')).toHaveText('2');
  });

  test('should open cart sidebar', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByTestId('open-cart-btn').click();
    await expect(page.getByTestId('cart-sidebar')).toBeVisible();
  });

  test('should close cart sidebar with close button', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByTestId('open-cart-btn').click();
    await page.getByTestId('close-cart').click();
    await expect(page.getByTestId('cart-sidebar')).not.toBeInViewport();
  });

  test('should close cart sidebar by clicking overlay', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByTestId('open-cart-btn').click();
    await page.getByTestId('cart-overlay').click();
    await expect(page.getByTestId('cart-sidebar')).not.toBeInViewport();
  });

  test('should show item in cart sidebar', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByTestId('open-cart-btn').click();
    const cartItems = page.locator('[data-testid^="cart-item-"]');
    await expect(cartItems).toHaveCount(1);
  });

  test('should update quantity inside cart sidebar', async ({ page }) => {
    const itemEl = page.locator('[data-testid^="menu-item-"]').first();
    const itemId = (await itemEl.getAttribute('data-testid')).replace('menu-item-', '');
    await page.getByTestId(`add-to-cart-${itemId}`).click();
    await page.getByTestId('open-cart-btn').click();
    await page.getByTestId(`cart-increase-${itemId}`).click();
    await expect(page.getByTestId(`cart-qty-${itemId}`)).toHaveText('2');
  });

  test('should remove item from cart sidebar', async ({ page }) => {
    const itemEl = page.locator('[data-testid^="menu-item-"]').first();
    const itemId = (await itemEl.getAttribute('data-testid')).replace('menu-item-', '');
    await page.getByTestId(`add-to-cart-${itemId}`).click();
    await page.getByTestId('open-cart-btn').click();
    await page.getByTestId(`cart-remove-${itemId}`).click();
    await expect(page.getByText('Your cart is empty')).toBeVisible();
  });

  test('should show cart summary with total', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByTestId('open-cart-btn').click();
    await expect(page.getByTestId('cart-summary')).toBeVisible();
    await expect(page.getByTestId('grand-total')).toBeVisible();
  });

  test('should clear all items with Clear Cart button', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByTestId('open-cart-btn').click();
    await page.getByTestId('clear-cart-btn').click();
    await expect(page.getByText('Your cart is empty')).toBeVisible();
  });

  test('should navigate to checkout from cart sidebar', async ({ page }) => {
    await page.locator('[data-testid^="add-to-cart-"]').first().click();
    await page.getByTestId('open-cart-btn').click();
    await page.getByTestId('checkout-btn').click();
    await expect(page).toHaveURL('/checkout');
  });

  test('should add item to cart from food detail modal', async ({ page }) => {
    await page.locator('[data-testid^="menu-item-"]').first().locator('img').click();
    await page.getByTestId('food-modal').waitFor({ timeout: 5000 });
    await page.getByTestId('modal-add-btn').click();
    await expect(page.getByTestId('cart-count')).toBeVisible();
  });
});
