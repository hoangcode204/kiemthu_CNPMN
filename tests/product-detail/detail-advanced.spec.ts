// ============================================================
// MODULE CHI TIẾT SẢN PHẨM - NHÓM 5: CROSS-BROWSER & SOFT (TC_DETAIL_049-050)
// Phụ trách: Đặng Xuân Hùng (CT070129)
// Kỹ thuật: Cross-browser, Soft Assertions
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { PRODUCT_SLUGS } from '../../utils/constants';

test.describe('Nhóm 2.5 - Cross-browser & Soft Assertions @regression', () => {

  test('TC_DETAIL_049: should work correctly on Firefox browser', async ({ productPage, page, browserName }) => {
    // Cross-browser: test trên Firefox
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    const url = page.url();
    expect(url).toContain('/products/');

    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.toLowerCase()).toContain('iphone');

    console.log(`Running on browser: ${browserName}`);
  });

  test('TC_DETAIL_050: should pass multiple product info checks using soft assertions', async ({ productPage, page }) => {
    // Soft Assertions: kiểm tra 6 thông tin sản phẩm cùng lúc
    // Nếu 1 điều kiện fail, test vẫn tiếp tục kiểm tra các điều kiện còn lại
    await productPage.openProduct(PRODUCT_SLUGS.IPHONE_17_PRO_MAX);

    // 1. URL đúng
    expect.soft(page.url()).toContain('/products/');

    // 2. Page title có nội dung
    const pageTitle = await page.title();
    expect.soft(pageTitle).toBeTruthy();
    expect.soft(pageTitle.length).toBeGreaterThan(0);

    // 3. Tên sản phẩm hiển thị
    const productName = await productPage.getProductName();
    expect.soft(productName).toBeTruthy();
    expect.soft(productName.toLowerCase()).toContain('iphone');

    // 4. Giá hiển thị
    const priceText = await productPage.getPriceText();
    expect.soft(priceText).toBeTruthy();
    expect.soft(priceText).toMatch(/\d/);

    // 5. Có ảnh sản phẩm
    const imageCount = await productPage.getImageCount();
    expect.soft(imageCount).toBeGreaterThan(0);

    // 6. Nút Add to Cart hiển thị
    const addToCartVisible = await productPage.addToCartButton.isVisible().catch(() => false);
    expect.soft(addToCartVisible).toBeTruthy();

    // Assertion cứng cuối cùng
    expect(page.url()).toContain('mhm.vn');

    console.log(`Soft assertions summary: name="${productName}", price="${priceText}", images=${imageCount}`);
  });
});
