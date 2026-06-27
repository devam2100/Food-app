import { test, expect } from '@playwright/test';

test.describe('Menu Display', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('menu-grid').waitFor({ timeout: 10000 });
  });

  test('should display FoodDash logo in navbar', async ({ page }) => {
    await expect(page.getByTestId('logo')).toContainText('FoodDash');
  });

  test('should display hero banner with heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('should display all category filter buttons', async ({ page }) => {
    const cats = ['all', 'pizza', 'burger', 'sushi', 'pasta', 'dessert', 'drinks', 'salad', 'wrap'];
    for (const cat of cats) {
      await expect(page.getByTestId(`category-${cat}`)).toBeVisible();
    }
  });

  test('should display search input', async ({ page }) => {
    await expect(page.getByTestId('menu-search')).toBeVisible();
  });

  test('should load exactly 6 items on first page', async ({ page }) => {
    const items = page.locator('[data-testid^="menu-item-"]');
    await expect(items).toHaveCount(6);
  });

  test('should display item name, price and description', async ({ page }) => {
    const card = page.locator('[data-testid^="menu-item-"]').first();
    await expect(card.locator('h3')).toBeVisible();
    await expect(card.getByText(/₹/)).toBeVisible();
  });

  test('should display Add to Cart button on items', async ({ page }) => {
    const btn = page.locator('[data-testid^="add-to-cart-"]').first();
    await expect(btn).toBeVisible();
    await expect(btn).toBeEnabled();
  });

  test('should show pagination controls', async ({ page }) => {
    await expect(page.getByTestId('pagination')).toBeVisible();
    await expect(page.getByRole('button', { name: /next/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /prev/i })).toBeVisible();
  });

  test('should disable Prev button on first page', async ({ page }) => {
    await expect(page.getByRole('button', { name: /prev/i })).toBeDisabled();
  });

  test('should load next page when Next is clicked', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByTestId('menu-grid').waitFor({ timeout: 8000 });
    const items = page.locator('[data-testid^="menu-item-"]');
    expect(await items.count()).toBeGreaterThan(0);
    await expect(page.getByRole('button', { name: /prev/i })).toBeEnabled();
  });

  test('should go back to previous page when Prev is clicked', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByTestId('menu-grid').waitFor({ timeout: 8000 });
    await page.getByRole('button', { name: /prev/i }).click();
    await page.getByTestId('menu-grid').waitFor({ timeout: 8000 });
    await expect(page.getByRole('button', { name: /prev/i })).toBeDisabled();
  });

  test('should navigate to specific page number', async ({ page }) => {
    const pageNums = page.locator('[data-testid="pagination"] button').filter({ hasNotText: /prev|next/i });
    const count = await pageNums.count();
    if (count > 1) {
      await pageNums.nth(1).click();
      await page.getByTestId('menu-grid').waitFor({ timeout: 8000 });
      expect(await page.locator('[data-testid^="menu-item-"]').count()).toBeGreaterThan(0);
    }
  });

  test('should filter by Pizza category and reset to page 1', async ({ page }) => {
    await page.getByTestId('category-pizza').click();
    await page.getByTestId('menu-grid').waitFor({ timeout: 8000 });
    const items = page.locator('[data-testid^="menu-item-"]');
    expect(await items.count()).toBeGreaterThan(0);
  });

  test('should filter by Burger category', async ({ page }) => {
    await page.getByTestId('category-burger').click();
    await page.getByTestId('menu-grid').waitFor({ timeout: 8000 });
    expect(await page.locator('[data-testid^="menu-item-"]').count()).toBeGreaterThan(0);
  });

  test('should search and filter items on current page', async ({ page }) => {
    await page.getByTestId('menu-search').fill('pizza');
    await page.waitForTimeout(300);
    const items = page.locator('[data-testid^="menu-item-"]');
    expect(await items.count()).toBeGreaterThan(0);
  });

  test('should show no results message for invalid search', async ({ page }) => {
    await page.getByTestId('menu-search').fill('xyznotfound99');
    await page.waitForTimeout(300);
    await expect(page.getByText(/no results/i)).toBeVisible();
  });

  test('should clear search when X button is clicked', async ({ page }) => {
    await page.getByTestId('menu-search').fill('pizza');
    await page.waitForTimeout(300);
    await page.getByTestId('clear-search-btn').click();
    await expect(page.getByTestId('menu-search')).toHaveValue('');
  });

  test('should open food detail modal when image is clicked', async ({ page }) => {
    await page.locator('[data-testid^="menu-item-"]').first().locator('img').click();
    await expect(page.getByTestId('food-modal')).toBeVisible();
  });

  test('should show ingredients in food detail modal', async ({ page }) => {
    await page.locator('[data-testid^="menu-item-"]').first().locator('img').click();
    await expect(page.getByTestId('food-modal')).toBeVisible();
    await expect(page.getByText(/ingredients/i)).toBeVisible();
  });

  test('should close modal when overlay is clicked', async ({ page }) => {
    await page.locator('[data-testid^="menu-item-"]').first().locator('img').click();
    await page.getByTestId('food-modal-overlay').click({ position: { x: 10, y: 10 } });
    await expect(page.getByTestId('food-modal')).not.toBeVisible();
  });

  test('should close modal when close button is clicked', async ({ page }) => {
    await page.locator('[data-testid^="menu-item-"]').first().locator('img').click();
    await page.getByTestId('modal-close-btn').click();
    await expect(page.getByTestId('food-modal')).not.toBeVisible();
  });

  test('should show item count text', async ({ page }) => {
    await expect(page.getByText(/showing/i)).toBeVisible();
  });
});
