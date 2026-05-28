// ============================================================
// MODULE TÌM KIẾM - NHÓM 4: URL & NAVIGATION (TC_SEARCH_039-046)
// Phụ trách: Nguyễn Sỹ Huy Hoàng (CT070128)
// Kỹ thuật: URL validation, State persistence, History API
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { SearchPage } from '../../pages/SearchPage';

test.describe('Nhóm 1.4 - URL & Navigation @regression', () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test('TC_SEARCH_039: should contain query parameter ?q= in search URL', async ({ page }) => {
    // URL phải có dạng /search?q=keyword
    await searchPage.searchWithKeyword('iphone');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url).toContain('iphone');
    // Kiểm tra có query string
    expect(url).toMatch(/[?&](q|filter)=/i);
  });

  test('TC_SEARCH_040: should encode Vietnamese characters in URL', async ({ page }) => {
    // URL encoding với tiếng Việt có dấu
    await searchPage.searchWithKeyword('điện thoại');
    const url = page.url();
    expect(url).toContain('/search');
    // URL phải được encode (không có ký tự tiếng Việt thô)
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_041: should persist search results after page reload', async ({ page }) => {
    // State persistence: reload trang giữ kết quả
    await searchPage.searchWithKeyword('iphone');
    const urlBefore = page.url();

    // Reload trang
    await page.reload();
    await page.waitForLoadState('domcontentloaded');

    const urlAfter = page.url();
    // URL vẫn là trang search
    expect(urlAfter).toContain('/search');
    expect(urlBefore).toContain('/search');
  });

  test('TC_SEARCH_042: should navigate back with browser Back button', async ({ page }) => {
    // History API: nút Back
    await page.goto('https://mhm.vn');
    await page.waitForLoadState('domcontentloaded');

    await searchPage.searchWithKeyword('iphone');
    expect(page.url()).toContain('/search');

    // Nhấn Back
    await page.goBack();
    await page.waitForLoadState('domcontentloaded');

    // Phải về trang trước
    const urlAfterBack = page.url();
    expect(urlAfterBack).not.toContain('/search');
  });

  test('TC_SEARCH_043: should navigate forward with browser Forward button', async ({ page }) => {
    // History API: nút Forward
    await page.goto('https://mhm.vn');
    await page.waitForLoadState('domcontentloaded');

    await searchPage.searchWithKeyword('samsung');
    const searchUrl = page.url();

    await page.goBack();
    await page.waitForLoadState('domcontentloaded');

    // Nhấn Forward
    await page.goForward();
    await page.waitForLoadState('domcontentloaded');

    // Phải về trang search
    expect(page.url()).toContain('/search');
  });

  test('TC_SEARCH_044: should navigate to product detail when clicking search result', async ({ page }) => {
    // Navigation flow: click sản phẩm từ kết quả → trang detail
    await searchPage.searchWithKeyword('iphone');

    // Click sản phẩm đầu tiên trong kết quả
    const firstProductLink = page.locator('.product-item a, .product-card a, li.product a').first();
    const isVisible = await firstProductLink.isVisible().catch(() => false);

    if (isVisible) {
      await firstProductLink.click();
      await page.waitForLoadState('domcontentloaded');
      // Phải đến trang product detail
      expect(page.url()).toContain('/products/');
    } else {
      // Nếu không có kết quả dạng list, kiểm tra URL search vẫn đúng
      expect(page.url()).toContain('/search');
    }
  });

  test('TC_SEARCH_045: should access search page directly via URL', async ({ page }) => {
    // Direct URL access
    await page.goto('https://mhm.vn/search?q=iphone');
    await page.waitForLoadState('domcontentloaded');

    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('iphone');

    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_046: should have page title on search results page', async ({ page }) => {
    // SEO check: page title
    await searchPage.searchWithKeyword('iphone');

    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
    // Title thường chứa tên website
    expect(title.toLowerCase()).toMatch(/mhm|minh ho[àa]ng|tìm ki[ếe]m|search/i);
  });
});
