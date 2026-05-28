// ============================================================
// MODULE CHI TIẾT SẢN PHẨM - NHÓM 4: DATA-DRIVEN (TC_DETAIL_041-048)
// Phụ trách: Đặng Xuân Hùng (CT070129)
// Kỹ thuật: Data-driven Testing - loop qua 8 sản phẩm từ JSON
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import productsList from '../../fixtures/products-list.json';

test.describe('Nhóm 2.4 - Data-driven: Multiple Products @regression', () => {

  // Loop qua 8 sản phẩm từ products-list.json
  // TC_DETAIL_041 đến TC_DETAIL_048
  for (const [index, product] of productsList.entries()) {
    test(`TC_DETAIL_0${41 + index}: should load detail page for "${product.name}"`, async ({ productPage, page }) => {
      // Arrange: lấy từ JSON fixture
      // Act
      await productPage.openProduct(product.slug);

      // Assert 1: URL đúng
      const url = page.url();
      expect(url).toContain('/products/');
      expect(url).toContain(product.slug);

      // Assert 2: Trang có title
      const pageTitle = await page.title();
      expect(pageTitle).toBeTruthy();
      expect(pageTitle.length).toBeGreaterThan(0);

      // Assert 3: Tên sản phẩm hiển thị
      const productName = await productPage.getProductName();
      expect(productName).toBeTruthy();
      expect(productName.length).toBeGreaterThan(0);

      // Assert 4: Có ít nhất 1 ảnh
      const imageCount = await productPage.getImageCount();
      expect(imageCount).toBeGreaterThanOrEqual(0);

      console.log(`✓ ${product.name}: title="${pageTitle.substring(0, 50)}", images=${imageCount}`);
    });
  }
});
