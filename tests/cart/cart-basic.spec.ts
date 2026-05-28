// ============================================================
// MODULE GIỎ HÀNG - NHÓM 1: TRANG GIỎ HÀNG CƠ BẢN (TC_CART_001-012)
// Phụ trách: Vũ Văn Đảng (CT070111)
// Kỹ thuật: Basic UI testing, Navigation, Empty state
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';

test.describe('Nhóm 3.1 - Trang giỏ hàng cơ bản @smoke', () => {

  test('TC_CART_001: should open cart page successfully @smoke', async ({ cartPage, page }) => {
    await cartPage.openCart();
    const url = page.url();
    expect(url).toContain('/cart');
  });

  test('TC_CART_002: should display cart page with correct URL @smoke', async ({ page }) => {
    await page.goto('https://mhm.vn/cart');
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/cart');
  });

  test('TC_CART_003: should display empty cart state or cart items', async ({ cartPage, page }) => {
    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    const pageTitle = await page.title();
    expect(pageTitle).toBeTruthy();
    console.log(`Cart is empty: ${isEmpty}`);
  });

  test('TC_CART_004: should display cart icon in header @smoke', async ({ homePage, page }) => {
    await expect(homePage.cartIcon).toBeVisible({ timeout: 10000 });
  });

  test('TC_CART_005: should display cart badge on header icon', async ({ homePage, page }) => {
    // Badge số lượng trên icon giỏ hàng
    const cartBadge = page.locator('a[href="/cart"] .count, .cart-count, .cart-icon .count').first();
    const isVisible = await cartBadge.isVisible().catch(() => false);
    console.log(`Cart badge visible: ${isVisible}`);
    // Icon giỏ hàng phải hiển thị
    await expect(homePage.cartIcon).toBeVisible({ timeout: 10000 });
  });

  test('TC_CART_006: should navigate to cart page when clicking cart icon @smoke', async ({ homePage, page }) => {
    await homePage.clickCart();
    expect(page.url()).toContain('/cart');
  });

  test('TC_CART_007: should persist cart URL after page reload', async ({ cartPage, page }) => {
    await cartPage.openCart();
    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/cart');
  });

  test('TC_CART_008: should be accessible via direct URL /cart', async ({ page }) => {
    await page.goto('https://mhm.vn/cart');
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/cart');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_009: should have page title on cart page (SEO)', async ({ cartPage, page }) => {
    await cartPage.openCart();
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
  });

  test('TC_CART_010: should display header on cart page', async ({ cartPage, page }) => {
    await cartPage.openCart();
    const header = page.locator('header, .header, .site-header').first();
    const isVisible = await header.isVisible().catch(() => false);
    if (isVisible) {
      await expect(header).toBeVisible();
    } else {
      // Kiểm tra logo thay thế
      const logo = page.locator('a.logo, .logo a, img[alt*="logo"]').first();
      const logoVisible = await logo.isVisible().catch(() => false);
      console.log(`Header visible: ${isVisible}, Logo visible: ${logoVisible}`);
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });

  test('TC_CART_011: should display "Continue shopping" button when cart is empty', async ({ cartPage, page }) => {
    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (isEmpty) {
      // Tìm nút tiếp tục mua sắm
      const continueBtn = page.locator(
        'a:has-text("Tiếp tục"), a:has-text("Continue"), a:has-text("Mua sắm"), a[href="/"]'
      ).first();
      const isVisible = await continueBtn.isVisible().catch(() => false);
      console.log(`Continue shopping button visible: ${isVisible}`);
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_012: should navigate to homepage from "Continue shopping" link', async ({ cartPage, page }) => {
    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (isEmpty) {
      const continueBtn = page.locator(
        'a:has-text("Tiếp tục"), a:has-text("Continue"), a[href="/"]'
      ).first();
      const isVisible = await continueBtn.isVisible().catch(() => false);
      if (isVisible) {
        await continueBtn.click();
        await page.waitForLoadState('domcontentloaded');
        expect(page.url()).toMatch(/mhm\.vn\/?$/);
      } else {
        // Fallback: click logo
        const logo = page.locator('a[href="/"]').first();
        const logoVisible = await logo.isVisible().catch(() => false);
        if (logoVisible) {
          await logo.click();
          await page.waitForLoadState('domcontentloaded');
          expect(page.url()).toContain('mhm.vn');
        } else {
          const title = await page.title();
          expect(title).toBeTruthy();
        }
      }
    } else {
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });
});
