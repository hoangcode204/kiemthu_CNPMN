// ============================================================
// MODULE TÌM KIẾM - NHÓM 3: DATA-DRIVEN TESTING (TC_SEARCH_029-038)
// Phụ trách: Nguyễn Sỹ Huy Hoàng (CT070128)
// Kỹ thuật: Data-driven Testing với JSON fixtures + for...of loop
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { SearchPage } from '../../pages/SearchPage';
import searchKeywords from '../../fixtures/search-keywords.json';

test.describe('Nhóm 1.3 - Data-driven Testing @regression', () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  // ── Data-driven: Loop qua 5 brand names ─────────────────
  // TC_SEARCH_029 đến TC_SEARCH_033

  for (const [index, brand] of searchKeywords.brands.entries()) {
    test(`TC_SEARCH_0${29 + index}: should search brand "${brand}" and reach search page`, async ({ page }) => {
      // Arrange: lấy từ JSON fixture
      // Act
      await searchPage.searchWithKeyword(brand);

      // Assert
      const url = page.url();
      expect(url).toContain('/search');
      expect(url.toLowerCase()).toContain(encodeURIComponent(brand).toLowerCase().replace(/%20/g, '+').substring(0, 5));

      const title = await page.title();
      expect(title).toBeTruthy();
      expect(title.length).toBeGreaterThan(0);
    });
  }

  // ── Data-driven: Loop qua 5 product types ───────────────
  // TC_SEARCH_034 đến TC_SEARCH_038

  for (const [index, productType] of searchKeywords.productTypes.entries()) {
    test(`TC_SEARCH_0${34 + index}: should search product type "${productType}" and reach search page`, async ({ page }) => {
      // Arrange: lấy từ JSON fixture
      // Act
      await searchPage.searchWithKeyword(productType);

      // Assert
      const url = page.url();
      expect(url).toContain('/search');

      const title = await page.title();
      expect(title).toBeTruthy();
      expect(title.length).toBeGreaterThan(0);
    });
  }
});
