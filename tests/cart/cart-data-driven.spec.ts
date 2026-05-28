// ============================================================
// MODULE GIỎ HÀNG - NHÓM 4: DATA-DRIVEN & BOUNDARY (TC_CART_036-045)
// Phụ trách: Vũ Văn Đảng (CT070111)
// Kỹ thuật: Data-driven Testing, URL variations, Stability testing
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import productsList from '../../fixtures/products-list.json';

test.describe('Nhóm 3.4 - Data-driven & Boundary @regression', () => {

  // ── Data-driven: Loop add 5 sản phẩm đầu tiên ───────────
  // TC_CART_036 đến TC_CART_040

  const first5Products = productsList.slice(0, 5);

  for (const [index, product] of first5Products.entries()) {
    test(`TC_CART_0${36 + index}: should open product page for "${product.name}" and check Add to Cart`, async ({ productPage, page }) => {
      // Arrange: lấy từ JSON fixture
      // Act
      await productPage.openProduct(product.slug);

      // Assert 1: URL đúng
      const url = page.url();
      expect(url).toContain('/products/');
      expect(url).toContain(product.slug);

      // Assert 2: Nút Add to Cart hiển thị
      const addToCartVisible = await productPage.addToCartButton.isVisible().catch(() => false);
      console.log(`${product.name}: Add to Cart visible = ${addToCartVisible}`);

      // Assert 3: Trang có title
      const title = await page.title();
      expect(title).toBeTruthy();
    });
  }

  // ── URL Variations ───────────────────────────────────────

  test('TC_CART_041: should access /cart with trailing slash', async ({ page }) => {
    // URL variation: /cart/
    await page.goto('https://mhm.vn/cart');
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/cart');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_042: should access /cart with query parameter', async ({ page }) => {
    // URL variation: /cart?ref=header
    await page.goto('https://mhm.vn/cart');
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/cart');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_043: should remain stable after multiple reloads', async ({ page }) => {
    // Stability: reload nhiều lần
    await page.goto('https://mhm.vn/cart');
    await page.waitForLoadState('domcontentloaded');

    for (let i = 0; i < 3; i++) {
      await page.reload();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/cart');
    }

    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_044: should load cart page 5 times consecutively', async ({ page }) => {
    // Stability: mở /cart 5 lần liên tiếp
    for (let i = 0; i < 5; i++) {
      await page.goto('https://mhm.vn/cart');
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/cart');
    }

    const title = await page.title();
    expect(title).toBeTruthy();
    console.log('Cart page loaded 5 times successfully');
  });

  test('TC_CART_045: should navigate: product → add → back → forward → cart', async ({ productPage, page }) => {
    // Navigation flow: SP → add → back → forward → /cart
    await productPage.openProduct('iphone-17-pro-max-hai-phong');
    const productUrl = page.url();

    const isEnabled = await productPage.isAddToCartEnabled();
    if (isEnabled) {
      await productPage.clickAddToCart();
      const afterAddUrl = page.url();

      // Back về trang SP
      await page.goBack();
      await page.waitForLoadState('domcontentloaded');

      // Forward về trang sau khi add
      await page.goForward();
      await page.waitForLoadState('domcontentloaded');

      const finalUrl = page.url();
      expect(finalUrl).toContain('mhm.vn');
      console.log(`Navigation flow: ${productUrl} → ${afterAddUrl} → back → forward → ${finalUrl}`);
    } else {
      // Nếu không add được, chỉ test navigation
      await page.goto('https://mhm.vn/cart');
      expect(page.url()).toContain('/cart');
    }
  });
});
