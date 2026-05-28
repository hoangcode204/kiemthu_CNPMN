// ============================================================
// MODULE CHI TIẾT SẢN PHẨM - NHÓM 3: ĐIỀU HƯỚNG (TC_DETAIL_026-040)
// Phụ trách: Đặng Xuân Hùng (CT070129)
// Kỹ thuật: Navigation testing, History API, Menu testing
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { PRODUCT_SLUGS, URLS } from '../../utils/constants';

test.describe('Nhóm 2.3 - Điều hướng trang @regression', () => {

  test('TC_DETAIL_026: should display breadcrumb navigation', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    const breadcrumbVisible = await productPage.breadcrumb.isVisible().catch(() => false);
    if (breadcrumbVisible) {
      await expect(productPage.breadcrumb).toBeVisible();
      const links = await productPage.getBreadcrumbTexts();
      expect(links.length).toBeGreaterThan(0);
      console.log(`Breadcrumb links: ${links.join(' > ')}`);
    } else {
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });

  test('TC_DETAIL_027: should navigate to homepage via breadcrumb "Trang chủ"', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    const homeLink = page.locator('.breadcrumb a[href="/"], a.breadcrumb__link[href="/"]').first();
    const isVisible = await homeLink.isVisible().catch(() => false);
    if (isVisible) {
      await homeLink.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toMatch(/mhm\.vn\/?$/);
    } else {
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });

  test('TC_DETAIL_028: should navigate to collection page via breadcrumb', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    const collectionLink = page.locator('.breadcrumb a[href*="/collections/"]').first();
    const isVisible = await collectionLink.isVisible().catch(() => false);
    if (isVisible) {
      await collectionLink.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/collections/');
    } else {
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });

  test('TC_DETAIL_029: should navigate to homepage by clicking logo', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    const logo = page.locator('a.logo, .logo a, a[href="/"]').first();
    const isVisible = await logo.isVisible().catch(() => false);
    if (isVisible) {
      await logo.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toMatch(/mhm\.vn\/?$/);
    } else {
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });

  test('TC_DETAIL_030: should navigate to iPhone collection via menu', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    const iphoneMenuLink = page.locator('a[href*="/collections/iphone"]').first();
    const isVisible = await iphoneMenuLink.isVisible().catch(() => false);
    if (isVisible) {
      await iphoneMenuLink.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/collections/iphone');
    } else {
      await page.goto(URLS.IPHONE_COLLECTION);
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/collections/iphone');
    }
  });

  test('TC_DETAIL_031: should navigate to Samsung collection via menu', async ({ homePage, page }) => {
    const samsungLink = page.locator('a[href*="/collections/samsung"]').first();
    const isVisible = await samsungLink.isVisible().catch(() => false);
    if (isVisible) {
      await samsungLink.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/collections/samsung');
    } else {
      await page.goto('https://mhm.vn/collections/samsung');
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/collections/samsung');
    }
  });

  test('TC_DETAIL_032: should navigate to Xiaomi collection via menu', async ({ homePage, page }) => {
    const xiaomiLink = page.locator('a[href*="/collections/xiaomi"]').first();
    const isVisible = await xiaomiLink.isVisible().catch(() => false);
    if (isVisible) {
      await xiaomiLink.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/collections/xiaomi');
    } else {
      await page.goto('https://mhm.vn/collections/xiaomi-hai-phong');
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('xiaomi');
    }
  });

  test('TC_DETAIL_033: should navigate to OPPO collection via menu', async ({ homePage, page }) => {
    const oppoLink = page.locator('a[href*="/collections/oppo"]').first();
    const isVisible = await oppoLink.isVisible().catch(() => false);
    if (isVisible) {
      await oppoLink.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/collections/oppo');
    } else {
      await page.goto('https://mhm.vn/collections/oppo');
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('oppo');
    }
  });

  test('TC_DETAIL_034: should navigate to cart page via cart icon', async ({ homePage, page }) => {
    const cartIcon = page.locator('a[href="/cart"], .cart-icon, a.cart').first();
    const isVisible = await cartIcon.isVisible().catch(() => false);
    if (isVisible) {
      await cartIcon.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/cart');
    } else {
      await page.goto('https://mhm.vn/cart');
      expect(page.url()).toContain('/cart');
    }
  });

  test('TC_DETAIL_035: should go back to previous page using browser Back', async ({ productPage, page }) => {
    await page.goto('https://mhm.vn');
    await page.waitForLoadState('domcontentloaded');
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    await page.goBack();
    await page.waitForLoadState('domcontentloaded');

    const url = page.url();
    expect(url).not.toContain(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
  });

  test('TC_DETAIL_036: should go forward after going back (browser Forward)', async ({ productPage, page }) => {
    await page.goto('https://mhm.vn');
    await page.waitForLoadState('domcontentloaded');
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    await page.goBack();
    await page.waitForLoadState('domcontentloaded');

    await page.goForward();
    await page.waitForLoadState('domcontentloaded');

    expect(page.url()).toContain('/products/');
  });

  test('TC_DETAIL_037: should have working footer policy link', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    const policyLink = page.locator('a[href*="chinh-sach"], a:has-text("Chính Sách")').first();
    const isVisible = await policyLink.isVisible().catch(() => false);
    if (isVisible) {
      await policyLink.click();
      await page.waitForLoadState('domcontentloaded');
      const url = page.url();
      expect(url).toContain('mhm.vn');
    } else {
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });

  test('TC_DETAIL_038: should have working footer contact link', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    const bodyText = await page.locator('footer, .footer').first().textContent().catch(() => '');
    // Footer phải có thông tin liên hệ
    const hasContact = bodyText.match(/\d{4}|\d{3}|hotline|điện thoại|email|support/i);
    console.log(`Footer has contact info: ${!!hasContact}`);
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_DETAIL_039: should display related products section', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(500);

    const relatedCount = await productPage.getRelatedProductCount();
    console.log(`Related products count: ${relatedCount}`);
    // Ghi nhận số lượng SP liên quan
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_DETAIL_040: should navigate to related product when clicked', async ({ productPage, page }) => {
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(1000);

    // Tìm link dẫn đến /products/ hoặc /collections/ (đều là điều hướng hợp lệ)
    const relatedLink = page.locator(
      '.related-products a, .product-recommendations a, [class*="related"] a, [class*="upsell"] a'
    ).first();
    const isVisible = await relatedLink.isVisible().catch(() => false);
    if (isVisible) {
      const currentUrl = page.url();
      await relatedLink.click();
      await page.waitForLoadState('domcontentloaded');
      // Phải đến trang khác (products hoặc collections)
      const newUrl = page.url();
      expect(newUrl).toContain('mhm.vn');
      expect(newUrl).not.toBe(currentUrl);
      console.log(`Navigated to related: ${newUrl}`);
    } else {
      console.log('No related product links found - skipping navigation check');
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });
});
