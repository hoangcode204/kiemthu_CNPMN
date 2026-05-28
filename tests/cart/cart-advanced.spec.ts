// ============================================================
// MODULE GIỎ HÀNG - NHÓM 5: CROSS-BROWSER & SOFT (TC_CART_046-050)
// Phụ trách: Vũ Văn Đảng (CT070111)
// Kỹ thuật: Cross-browser, Soft Assertions, E2E Smoke test
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { PRODUCT_SLUGS } from '../../utils/constants';

test.describe('Nhóm 3.5 - Cross-browser & Advanced @regression', () => {

  test('TC_CART_046: should work correctly on Chromium browser', async ({ cartPage, page, browserName }) => {
    // Cross-browser: Chromium
    await cartPage.openCart();
    expect(page.url()).toContain('/cart');
    const title = await page.title();
    expect(title).toBeTruthy();
    console.log(`Cart test running on: ${browserName}`);
  });

  test('TC_CART_047: should work correctly on Firefox browser', async ({ cartPage, page, browserName }) => {
    // Cross-browser: Firefox
    await cartPage.openCart();
    expect(page.url()).toContain('/cart');
    const title = await page.title();
    expect(title).toBeTruthy();
    console.log(`Cart test running on: ${browserName}`);
  });

  test('TC_CART_048: should pass multiple cart page checks using soft assertions', async ({ cartPage, page }) => {
    // Soft Assertions: kiểm tra 5 thành phần cart cùng lúc
    await cartPage.openCart();

    // 1. URL đúng
    expect.soft(page.url()).toContain('/cart');

    // 2. Page title có nội dung
    const title = await page.title();
    expect.soft(title).toBeTruthy();
    expect.soft(title.length).toBeGreaterThan(0);

    // 3. Body có nội dung
    const bodyText = await page.locator('body').textContent();
    expect.soft(bodyText).toBeTruthy();
    expect.soft(bodyText!.length).toBeGreaterThan(50);

    // 4. Trang không có lỗi JavaScript
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.waitForTimeout(500);
    expect.soft(errors.length).toBe(0);

    // Assertion cứng cuối cùng
    expect(page.url()).toContain('mhm.vn');

    console.log(`Soft assertions: title="${title}", body length=${bodyText!.length}, JS errors=${errors.length}`);
  });

  test('TC_CART_049: should display cart icon consistently on homepage', async ({ homePage, page }) => {
    // UI consistency: icon giỏ hàng phải hiển thị nhất quán
    await expect(homePage.cartIcon).toBeVisible({ timeout: 10000 });

    // Kiểm tra icon có href đúng
    const cartHref = await homePage.cartIcon.getAttribute('href');
    expect(cartHref).toContain('/cart');

    console.log(`Cart icon href: ${cartHref}`);
  });

  test('TC_CART_050: should complete full cart smoke test (E2E flow) @smoke', async ({ productPage, cartPage, page }) => {
    // E2E Smoke test: toàn bộ flow giỏ hàng
    // Bước 1: Mở trang sản phẩm
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    expect(page.url()).toContain('/products/');

    // Bước 2: Kiểm tra nút Add to Cart
    const addToCartVisible = await productPage.addToCartButton.isVisible().catch(() => false);
    expect(addToCartVisible).toBeTruthy();

    // Bước 3: Thêm vào giỏ (nếu có thể)
    const isEnabled = await productPage.isAddToCartEnabled();
    if (isEnabled) {
      await productPage.clickAddToCart();
    }

    // Bước 4: Mở trang giỏ hàng
    await cartPage.openCart();
    expect(page.url()).toContain('/cart');

    // Bước 5: Kiểm tra trang giỏ hàng load OK
    const cartTitle = await page.title();
    expect(cartTitle).toBeTruthy();

    // Bước 6: Kiểm tra có thể quay về trang chủ
    await page.goto('https://mhm.vn');
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toMatch(/mhm\.vn\/?$/);

    console.log('E2E Cart smoke test completed successfully');
  });
});
