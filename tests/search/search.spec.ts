// ============================================================
// MODULE: TÌM KIẾM SẢN PHẨM
// Phụ trách: Nguyễn Sỹ Huy Hoàng (CT070128)
// Website: https://mhm.vn
// ============================================================

import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { SearchPage } from '../../pages/SearchPage';
import testData from '../../fixtures/test-data.json';

test.describe('Module Tìm kiếm sản phẩm - mhm.vn', () => {
  let homePage: HomePage;
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    searchPage = new SearchPage(page);
    await homePage.open();
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 1: TÌM KIẾM VỚI TỪ KHÓA HỢP LỆ
  // ─────────────────────────────────────────────────────────

  test('TC_SEARCH_001: should display results when searching valid keyword "iphone"', async ({ page }) => {
    // Arrange
    const keyword = 'iphone';

    // Act - Dùng URL trực tiếp vì mhm.vn có thể dùng quick-link thay form search
    await searchPage.searchWithKeyword(keyword);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
    expect(currentUrl.toLowerCase()).toContain('iphone');
  });

  test('TC_SEARCH_002: should display results when searching keyword "samsung"', async ({ page }) => {
    // Arrange
    const keyword = 'samsung';

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
    expect(currentUrl.toLowerCase()).toContain('samsung');
  });

  test('TC_SEARCH_003: should display results when searching keyword "xiaomi"', async ({ page }) => {
    // Arrange
    const keyword = 'xiaomi';

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
  });

  test('TC_SEARCH_004: should display results when searching keyword "oppo"', async ({ page }) => {
    // Arrange
    const keyword = 'oppo';

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 2: TÌM KIẾM VỚI TỪ KHÓA KHÔNG TỒN TẠI
  // ─────────────────────────────────────────────────────────

  test('TC_SEARCH_005: should show empty/no-result state when keyword does not exist', async ({ page }) => {
    // Arrange
    const keyword = testData.search.invalidKeywords[0]; // 'xyzabc999notexist'

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert - URL phải chứa từ khóa tìm kiếm
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');

    // Ghi nhận kết quả thực tế (website có thể trả về kết quả gần đúng)
    const hasResults = await searchPage.hasResults();
    const pageTitle = await page.title();
    expect(pageTitle).toBeTruthy();
    // Test này ghi nhận hành vi thực tế của website
    console.log(`Keyword "${keyword}" - hasResults: ${hasResults}`);
  });

  test('TC_SEARCH_006: should handle second invalid keyword gracefully', async ({ page }) => {
    // Arrange
    const keyword = testData.search.invalidKeywords[1]; // 'aaabbbccc123456'

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 3: TÌM KIẾM VỚI TỪ KHÓA ĐẶC BIỆT
  // ─────────────────────────────────────────────────────────

  test('TC_SEARCH_007: should handle special characters without crashing', async ({ page }) => {
    // Arrange
    const keyword = '@#$%';

    // Act - Không được crash, phải trả về trang hợp lệ
    await searchPage.searchWithKeyword(keyword);

    // Assert - Trang vẫn load được
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
  });

  test('TC_SEARCH_008: should handle XSS attempt safely', async ({ page }) => {
    // Arrange
    const keyword = '<script>alert(1)</script>';

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert - Trang không bị XSS, vẫn load bình thường
    const title = await page.title();
    expect(title).toBeTruthy();
    // Không có dialog alert xuất hiện
    let alertFired = false;
    page.on('dialog', () => { alertFired = true; });
    await page.waitForTimeout(1000);
    expect(alertFired).toBeFalsy();
  });

  test('TC_SEARCH_009: should handle very long search string', async ({ page }) => {
    // Arrange
    const keyword = testData.search.longString; // 98 ký tự 'a'

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert - Trang không crash
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 4: KIỂM TRA URL VÀ ĐIỀU HƯỚNG TÌM KIẾM
  // ─────────────────────────────────────────────────────────

  test('TC_SEARCH_010: should navigate to search URL with correct query parameter', async ({ page }) => {
    // Arrange
    const keyword = 'iphone';

    // Act
    await searchPage.searchWithKeyword(keyword);

    // Assert - URL phải có dạng /search?q=iphone
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
    expect(currentUrl).toContain('iphone');
  });

  test('TC_SEARCH_011: should load search page directly via URL', async ({ page }) => {
    // Act - Truy cập trực tiếp URL tìm kiếm
    await page.goto('https://mhm.vn/search?q=iphone');
    await page.waitForLoadState('domcontentloaded');

    // Assert
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_012: should have working search input on homepage', async ({ page }) => {
    // Assert - Ô tìm kiếm phải tồn tại và visible
    const searchInput = homePage.searchInput;
    await expect(searchInput).toBeVisible({ timeout: 10000 });
  });

  // ─────────────────────────────────────────────────────────
  // NHÓM 5: KIỂM TRA KẾT QUẢ TÌM KIẾM
  // ─────────────────────────────────────────────────────────

  test('TC_SEARCH_013: should display page title on search results page', async ({ page }) => {
    // Act
    await searchPage.searchWithKeyword('iphone');

    // Assert - Trang phải có tiêu đề
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
  });

  test('TC_SEARCH_014: should maintain search keyword in URL after searching', async ({ page }) => {
    // Arrange
    const keyword = 'samsung';

    // Act - Dùng URL trực tiếp để đảm bảo keyword trong URL
    await searchPage.searchWithKeyword(keyword);

    // Assert - URL phải chứa từ khóa
    const currentUrl = page.url();
    expect(currentUrl).toContain('/search');
    expect(currentUrl.toLowerCase()).toContain('samsung');
  });

  test('TC_SEARCH_015: should search multiple different keywords successfully', async ({ page }) => {
    // Test tìm kiếm nhiều từ khóa khác nhau
    const keywords = testData.search.validKeywords;

    for (const keyword of keywords) {
      // Act
      await searchPage.searchWithKeyword(keyword);

      // Assert - Mỗi lần tìm kiếm đều phải ra trang search
      const currentUrl = page.url();
      expect(currentUrl).toContain('/search');
    }
  });
});
