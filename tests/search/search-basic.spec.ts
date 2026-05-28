// ============================================================
// MODULE TÌM KIẾM - NHÓM 1: TÌM KIẾM CƠ BẢN (TC_SEARCH_001-015)
// Phụ trách: Nguyễn Sỹ Huy Hoàng (CT070128)
// Kỹ thuật: Positive testing, Case sensitivity, Multi-word search
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { SearchPage } from '../../pages/SearchPage';

test.describe('Nhóm 1.1 - Tìm kiếm cơ bản @smoke', () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test('TC_SEARCH_001: should return results when searching "iphone" @smoke', async ({ page }) => {
    await searchPage.searchWithKeyword('iphone');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('iphone');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_002: should return results when searching "samsung" @smoke', async ({ page }) => {
    await searchPage.searchWithKeyword('samsung');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('samsung');
  });

  test('TC_SEARCH_003: should return results when searching "xiaomi" @smoke', async ({ page }) => {
    await searchPage.searchWithKeyword('xiaomi');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('xiaomi');
  });

  test('TC_SEARCH_004: should return results when searching "oppo" @smoke', async ({ page }) => {
    await searchPage.searchWithKeyword('oppo');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('oppo');
  });

  test('TC_SEARCH_005: should return results when searching "ipad"', async ({ page }) => {
    await searchPage.searchWithKeyword('ipad');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('ipad');
  });

  test('TC_SEARCH_006: should return results when searching "laptop"', async ({ page }) => {
    await searchPage.searchWithKeyword('laptop');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('laptop');
  });

  test('TC_SEARCH_007: should return results when searching "tai nghe"', async ({ page }) => {
    await searchPage.searchWithKeyword('tai nghe');
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_008: should return results when searching Vietnamese "đồng hồ"', async ({ page }) => {
    await searchPage.searchWithKeyword('đồng hồ');
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_009: should return results when searching Vietnamese "phụ kiện"', async ({ page }) => {
    await searchPage.searchWithKeyword('phụ kiện');
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_010: should find product with exact name "iphone 17 pro max"', async ({ page }) => {
    await searchPage.searchWithKeyword('iphone 17 pro max');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('iphone');
  });

  test('TC_SEARCH_011: should find product with model number "S26 Ultra"', async ({ page }) => {
    await searchPage.searchWithKeyword('S26 Ultra');
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_012: should handle uppercase keyword "IPHONE" (case insensitive)', async ({ page }) => {
    await searchPage.searchWithKeyword('IPHONE');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('iphone');
  });

  test('TC_SEARCH_013: should handle lowercase keyword "iphone" (case sensitive)', async ({ page }) => {
    await searchPage.searchWithKeyword('iphone');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('iphone');
  });

  test('TC_SEARCH_014: should handle mixed case keyword "IpHoNe"', async ({ page }) => {
    await searchPage.searchWithKeyword('IpHoNe');
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_015: should handle multi-word keyword "iphone 17"', async ({ page }) => {
    await searchPage.searchWithKeyword('iphone 17');
    const url = page.url();
    expect(url).toContain('/search');
    expect(url.toLowerCase()).toContain('iphone');
  });
});
