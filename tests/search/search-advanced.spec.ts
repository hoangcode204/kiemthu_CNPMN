// ============================================================
// MODULE TÌM KIẾM - NHÓM 5: CROSS-BROWSER & SOFT ASSERTIONS (TC_SEARCH_047-050)
// Phụ trách: Nguyễn Sỹ Huy Hoàng (CT070128)
// Kỹ thuật: Cross-browser, Soft Assertions, Network Spy
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { SearchPage } from '../../pages/SearchPage';

test.describe('Nhóm 1.5 - Cross-browser & Advanced @regression', () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test('TC_SEARCH_047: should work correctly on Chromium browser', async ({ page, browserName }) => {
    // Cross-browser: test trên Chromium
    // (test này chạy trên project chromium trong config)
    await searchPage.searchWithKeyword('iphone');

    const url = page.url();
    expect(url).toContain('/search');

    const title = await page.title();
    expect(title).toBeTruthy();

    // Ghi nhận browser đang chạy
    console.log(`Running on browser: ${browserName}`);
  });

  test('TC_SEARCH_048: should work correctly on Firefox browser', async ({ page, browserName }) => {
    // Cross-browser: test trên Firefox
    // (test này chạy trên project firefox trong config)
    await searchPage.searchWithKeyword('samsung');

    const url = page.url();
    expect(url).toContain('/search');

    const title = await page.title();
    expect(title).toBeTruthy();

    console.log(`Running on browser: ${browserName}`);
  });

  test('TC_SEARCH_049: should track network requests when searching @network', async ({ page }) => {
    // Network Spy: đếm số request gửi đến server khi search
    const requests: string[] = [];

    // Lắng nghe tất cả request
    page.on('request', (request) => {
      if (request.url().includes('mhm.vn')) {
        requests.push(request.url());
      }
    });

    await searchPage.searchWithKeyword('iphone');
    await page.waitForLoadState('networkidle');

    // Phải có ít nhất 1 request đến mhm.vn
    expect(requests.length).toBeGreaterThan(0);

    // Ít nhất 1 request phải là trang search
    const searchRequests = requests.filter(url => url.includes('/search'));
    expect(searchRequests.length).toBeGreaterThan(0);

    console.log(`Total requests: ${requests.length}, Search requests: ${searchRequests.length}`);
  });

  test('TC_SEARCH_050: should pass multiple conditions using soft assertions', async ({ page }) => {
    // Soft Assertions: kiểm tra nhiều điều kiện cùng lúc
    // Nếu 1 điều kiện fail, test vẫn tiếp tục kiểm tra các điều kiện còn lại
    await searchPage.searchWithKeyword('iphone');

    // Dùng expect.soft() - không dừng test khi fail
    expect.soft(page.url()).toContain('/search');
    expect.soft(page.url().toLowerCase()).toContain('iphone');

    const title = await page.title();
    expect.soft(title).toBeTruthy();
    expect.soft(title.length).toBeGreaterThan(0);

    // Kiểm tra trang có body content
    const bodyText = await page.locator('body').textContent();
    expect.soft(bodyText).toBeTruthy();
    expect.soft(bodyText!.length).toBeGreaterThan(100);

    // Cuối cùng dùng expect cứng để đảm bảo test fail nếu có lỗi
    expect(page.url()).toContain('mhm.vn');
  });
});
