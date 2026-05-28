// ============================================================
// MODULE TÌM KIẾM - NHÓM 2: NEGATIVE & BOUNDARY (TC_SEARCH_016-028)
// Phụ trách: Nguyễn Sỹ Huy Hoàng (CT070128)
// Kỹ thuật: Boundary Value Analysis, Equivalence Partitioning, Negative Testing
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { SearchPage } from '../../pages/SearchPage';
import searchKeywords from '../../fixtures/search-keywords.json';

test.describe('Nhóm 1.2 - Negative & Boundary Testing @regression', () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  // ── Boundary Value Analysis ──────────────────────────────

  test('TC_SEARCH_016: should handle empty string input (boundary min-1)', async ({ page }) => {
    // Equivalence class: input rỗng
    await searchPage.searchWithKeyword('');
    const title = await page.title();
    expect(title).toBeTruthy();
    // Trang không crash
    const url = page.url();
    expect(url).toContain('mhm.vn');
  });

  test('TC_SEARCH_017: should handle whitespace-only input', async ({ page }) => {
    // Equivalence class: chỉ khoảng trắng
    await searchPage.searchWithKeyword('   ');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_018: should handle single character input "a" (boundary min)', async ({ page }) => {
    // Boundary: 1 ký tự - giá trị biên nhỏ nhất có nghĩa
    await searchPage.searchWithKeyword(searchKeywords.boundary.min);
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_019: should handle medium-length keyword (boundary middle)', async ({ page }) => {
    // Boundary: chuỗi trung bình ~35 ký tự
    await searchPage.searchWithKeyword(searchKeywords.boundary.middle);
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_020: should handle 100-character keyword (boundary max)', async ({ page }) => {
    // Boundary: 100 ký tự - giá trị biên lớn
    const keyword = 'a'.repeat(100);
    await searchPage.searchWithKeyword(keyword);
    const title = await page.title();
    expect(title).toBeTruthy();
    // Trang không crash
    const url = page.url();
    expect(url).toContain('mhm.vn');
  });

  test('TC_SEARCH_021: should handle 200-character keyword (over boundary)', async ({ page }) => {
    // Boundary: 200 ký tự - vượt quá giá trị biên
    const keyword = 'a'.repeat(200);
    await searchPage.searchWithKeyword(keyword);
    const title = await page.title();
    expect(title).toBeTruthy();
    // Trang không crash dù input quá dài
  });

  // ── Equivalence Partitioning ─────────────────────────────

  test('TC_SEARCH_022: should handle number-only input "12345"', async ({ page }) => {
    // Equivalence class: chỉ số
    await searchPage.searchWithKeyword('12345');
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_023: should handle special characters "@#$%"', async ({ page }) => {
    // Equivalence class: ký tự đặc biệt
    await searchPage.searchWithKeyword('@#$%');
    const title = await page.title();
    expect(title).toBeTruthy();
    // Không crash, không có alert
    let alertFired = false;
    page.on('dialog', () => { alertFired = true; });
    await page.waitForTimeout(500);
    expect(alertFired).toBeFalsy();
  });

  test('TC_SEARCH_024: should handle single quote input (SQL escape test)', async ({ page }) => {
    // Security: dấu nháy đơn - kiểm tra SQL injection cơ bản
    await searchPage.searchWithKeyword("'");
    const title = await page.title();
    expect(title).toBeTruthy();
    // Trang không bị lỗi 500
    const url = page.url();
    expect(url).toContain('mhm.vn');
  });

  test('TC_SEARCH_025: should handle HTML tag input "<b>iphone</b>"', async ({ page }) => {
    // Security: HTML injection - kiểm tra XSS cơ bản
    await searchPage.searchWithKeyword('<b>iphone</b>');
    const title = await page.title();
    expect(title).toBeTruthy();
    // Không có script chạy
    let alertFired = false;
    page.on('dialog', () => { alertFired = true; });
    await page.waitForTimeout(500);
    expect(alertFired).toBeFalsy();
  });

  test('TC_SEARCH_026: should handle non-existent keyword "xyzabc999"', async ({ page }) => {
    // Negative: từ khóa không tồn tại
    await searchPage.searchWithKeyword('xyzabc999');
    const url = page.url();
    expect(url).toContain('/search');
    // Trang vẫn load bình thường
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_027: should handle Vietnamese diacritics "điện thoại"', async ({ page }) => {
    // Equivalence class: tiếng Việt có dấu
    await searchPage.searchWithKeyword('điện thoại');
    const url = page.url();
    expect(url).toContain('/search');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_SEARCH_028: should handle emoji input "📱"', async ({ page }) => {
    // Equivalence class: Unicode/Emoji
    await searchPage.searchWithKeyword('📱');
    const title = await page.title();
    expect(title).toBeTruthy();
    // Trang không crash
    const url = page.url();
    expect(url).toContain('mhm.vn');
  });
});
