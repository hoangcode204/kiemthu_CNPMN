// ============================================================
// SEARCH PAGE - Trang kết quả tìm kiếm
// Phụ trách: Nguyễn Sỹ Huy Hoàng (CT070128)
// ============================================================

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchPage extends BasePage {
  // Kết quả tìm kiếm
  readonly resultList: Locator;
  readonly resultItems: Locator;
  readonly emptyMessage: Locator;
  readonly searchHeading: Locator;

  // Breadcrumb
  readonly breadcrumb: Locator;

  constructor(page: Page) {
    super(page);

    // Danh sách kết quả - dùng nhiều selector để tương thích
    this.resultList = page.locator(
      '.search-results, .products-grid, .collection-grid, ul.products, .product-list'
    ).first();

    this.resultItems = page.locator(
      '.product-item, .product-card, .item-product, li.product'
    );

    // Thông báo không tìm thấy
    this.emptyMessage = page.locator(
      '.search-no-results, .no-results, p:has-text("không tìm thấy"), p:has-text("Không tìm thấy"), p:has-text("Nhập từ khóa")'
    ).first();

    // Tiêu đề trang tìm kiếm
    this.searchHeading = page.locator('h1, .page-title, .search-title').first();

    // Breadcrumb
    this.breadcrumb = page.locator('.breadcrumb, nav[aria-label="breadcrumb"]').first();
  }

  /**
   * Mở trang tìm kiếm với từ khóa
   */
  async searchWithKeyword(keyword: string): Promise<void> {
    await this.goto(`/search?q=${encodeURIComponent(keyword)}`);
  }

  /**
   * Lấy số lượng kết quả tìm kiếm
   */
  async getResultCount(): Promise<number> {
    return await this.resultItems.count();
  }

  /**
   * Lấy tên sản phẩm đầu tiên trong kết quả
   */
  async getFirstProductName(): Promise<string> {
    const firstItem = this.resultItems.first();
    const name = await firstItem.locator('h3, h2, .product-title, .product-name, a').first().textContent();
    return name?.trim() || '';
  }

  /**
   * Lấy tất cả tên sản phẩm trong kết quả
   */
  async getAllProductNames(): Promise<string[]> {
    const names: string[] = [];
    const count = await this.resultItems.count();
    for (let i = 0; i < count; i++) {
      const name = await this.resultItems.nth(i)
        .locator('h3, h2, .product-title, .product-name, a')
        .first()
        .textContent();
      if (name) names.push(name.trim());
    }
    return names;
  }

  /**
   * Click vào sản phẩm đầu tiên trong kết quả
   */
  async clickFirstProduct(): Promise<void> {
    await this.resultItems.first().locator('a').first().click();
    await this.waitForLoad();
  }

  /**
   * Kiểm tra URL có chứa từ khóa tìm kiếm không
   */
  isSearchUrl(keyword: string): boolean {
    const url = this.getCurrentUrl();
    return url.includes('/search') && url.includes(encodeURIComponent(keyword));
  }

  /**
   * Kiểm tra trang có hiển thị kết quả không (có ít nhất 1 sản phẩm)
   */
  async hasResults(): Promise<boolean> {
    const count = await this.resultItems.count();
    return count > 0;
  }
}
