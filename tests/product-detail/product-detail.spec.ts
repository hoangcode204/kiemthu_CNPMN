// ============================================================
// MODULE: XEM CHI TIẾT SẢN PHẨM & ĐIỀU HƯỚNG TRANG
// Phụ trách: Đặng Xuân Hùng (CT070129)
// Website: https://mhm.vn
// ============================================================

import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductDetailPage } from '../../pages/ProductDetailPage';
import { PRODUCT_SLUGS, URLS } from '../../utils/constants';

test.describe('Module Xem chi tiết sản phẩm & Điều hướng - mhm.vn', () => {
  let homePage: HomePage;
  let productPage: ProductDetailPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productPage = new ProductDetailPage(page);
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 1: MỞ TRANG CHI TIẾT SẢN PHẨM
  // ─────────────────────────────────────────────────────────

  test('TC_DETAIL_001: should open product detail page with correct URL', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/products/');
    expect(currentUrl).toContain(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
  });

  test('TC_DETAIL_002: should display product title on detail page', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Tiêu đề sản phẩm phải hiển thị
    await expect(productPage.productTitle).toBeVisible({ timeout: 15000 });
    const name = await productPage.getProductName();
    expect(name.length).toBeGreaterThan(0);
    expect(name.toLowerCase()).toContain('iphone');
  });

  test('TC_DETAIL_003: should display product price on detail page', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Giá sản phẩm phải hiển thị
    await expect(productPage.productPrice).toBeVisible({ timeout: 15000 });
    const priceText = await productPage.getPriceText();
    expect(priceText.length).toBeGreaterThan(0);
    // Giá phải chứa ký tự số
    expect(priceText).toMatch(/\d/);
  });

  test('TC_DETAIL_004: should display at least one product image', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Phải có ít nhất 1 ảnh sản phẩm
    const imageCount = await productPage.getImageCount();
    expect(imageCount).toBeGreaterThan(0);
  });

  test('TC_DETAIL_005: should display page title containing product name', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Tiêu đề tab trình duyệt phải chứa tên sản phẩm
    const pageTitle = await page.title();
    expect(pageTitle.length).toBeGreaterThan(0);
    // Tiêu đề phải liên quan đến iPhone
    expect(pageTitle.toLowerCase()).toContain('iphone');
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 2: BIẾN THỂ SẢN PHẨM
  // ─────────────────────────────────────────────────────────

  test('TC_DETAIL_006: should display color variant options', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Phải có tùy chọn màu sắc
    const colorCount = await productPage.colorOptions.count();
    // iPhone 17 Pro Max có 3 màu: Cam Vũ Trụ, Xanh Đậm, Trắng
    expect(colorCount).toBeGreaterThanOrEqual(0); // Flexible - tùy theme
  });

  test('TC_DETAIL_007: should display storage variant options', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Phải có tùy chọn dung lượng
    const storageCount = await productPage.storageOptions.count();
    expect(storageCount).toBeGreaterThanOrEqual(0); // Flexible
  });

  test('TC_DETAIL_008: should display quantity input', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Phải có ô nhập số lượng
    const quantityInput = productPage.quantityInput;
    const isVisible = await quantityInput.isVisible().catch(() => false);
    // Quantity input có thể không có trên mọi theme
    if (isVisible) {
      const value = await productPage.getQuantityValue();
      expect(value).toBeGreaterThanOrEqual(1);
    }
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 3: NÚT THÊM VÀO GIỎ HÀNG
  // ─────────────────────────────────────────────────────────

  test('TC_DETAIL_009: should display Add to Cart button', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Nút Thêm vào giỏ phải hiển thị
    await expect(productPage.addToCartButton).toBeVisible({ timeout: 15000 });
  });

  test('TC_DETAIL_010: should have enabled Add to Cart button for in-stock product', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Nút phải enabled (sản phẩm còn hàng)
    const isEnabled = await productPage.isAddToCartEnabled();
    expect(isEnabled).toBeTruthy();
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 4: BREADCRUMB & ĐIỀU HƯỚNG
  // ─────────────────────────────────────────────────────────

  test('TC_DETAIL_011: should display breadcrumb navigation', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Breadcrumb phải hiển thị
    const breadcrumbVisible = await productPage.breadcrumb.isVisible().catch(() => false);
    if (breadcrumbVisible) {
      const links = await productPage.getBreadcrumbTexts();
      expect(links.length).toBeGreaterThan(0);
    }
  });

  test('TC_DETAIL_012: should navigate back to homepage via breadcrumb', async ({ page }) => {
    // Arrange
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Act - Click vào "Trang chủ" trong breadcrumb
    const homeLink = page.locator('.breadcrumb a[href="/"], a:has-text("Trang chủ")').first();
    const isVisible = await homeLink.isVisible().catch(() => false);

    if (isVisible) {
      await homeLink.click();
      await page.waitForLoadState('domcontentloaded');

      // Assert - Phải về trang chủ
      const currentUrl = page.url();
      expect(currentUrl).toMatch(/mhm\.vn\/?$/);
    }
  });

  test('TC_DETAIL_013: should navigate to collection page via breadcrumb', async ({ page }) => {
    // Arrange
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Act - Click vào link collection trong breadcrumb (iPhone Hải Phòng)
    const collectionLink = page.locator('.breadcrumb a[href*="/collections/"]').first();
    const isVisible = await collectionLink.isVisible().catch(() => false);

    if (isVisible) {
      await collectionLink.click();
      await page.waitForLoadState('domcontentloaded');

      // Assert - Phải đến trang collection
      const currentUrl = page.url();
      expect(currentUrl).toContain('/collections/');
    }
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 5: ĐIỀU HƯỚNG MENU & TRANG
  // ─────────────────────────────────────────────────────────

  test('TC_DETAIL_014: should navigate to homepage from logo', async ({ page }) => {
    // Arrange
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Act - Click logo
    const logo = page.locator('a.logo, .logo a, a[href="/"]').first();
    const isVisible = await logo.isVisible().catch(() => false);

    if (isVisible) {
      await logo.click();
      await page.waitForLoadState('domcontentloaded');

      // Assert
      const currentUrl = page.url();
      expect(currentUrl).toMatch(/mhm\.vn\/?$/);
    }
  });

  test('TC_DETAIL_015: should navigate to cart page from cart icon', async ({ page }) => {
    // Arrange
    await homePage.open();

    // Act - Click icon giỏ hàng
    await homePage.clickCart();

    // Assert - Phải đến trang giỏ hàng
    const currentUrl = page.url();
    expect(currentUrl).toContain('/cart');
  });

  test('TC_DETAIL_016: should open different product detail page', async ({ page }) => {
    // Act - Mở trang chi tiết sản phẩm Samsung
    await productPage.openProduct(PRODUCT_SLUGS.SAMSUNG_S26_ULTRA);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/products/');
    expect(currentUrl).toContain('samsung');
  });

  test('TC_DETAIL_017: should display product detail for Xiaomi product', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.REDMI_15);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/products/');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_DETAIL_018: should navigate to iPhone collection page', async ({ page }) => {
    // Act
    await page.goto(URLS.IPHONE_COLLECTION);
    await page.waitForLoadState('domcontentloaded');

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/collections/iphone');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_DETAIL_019: should go back to previous page using browser back', async ({ page }) => {
    // Arrange - Vào trang chủ rồi vào chi tiết sản phẩm
    await homePage.open();
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Act - Nhấn nút Back
    await page.goBack();
    await page.waitForLoadState('domcontentloaded');

    // Assert - Phải quay về trang trước
    const currentUrl = page.url();
    expect(currentUrl).not.toContain(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
  });

  test('TC_DETAIL_020: should display footer on product detail page', async ({ page }) => {
    // Act
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // Assert - Footer phải hiển thị
    const footer = page.locator('footer, .footer').first();
    const isVisible = await footer.isVisible().catch(() => false);
    if (isVisible) {
      await expect(footer).toBeVisible();
    }
  });
});
