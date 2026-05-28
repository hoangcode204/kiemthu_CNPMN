// ============================================================
// CUSTOM FIXTURES - Tái sử dụng Page Objects qua test.extend()
// Giúp các test file không cần khởi tạo page object thủ công
// ============================================================

import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CartPage } from '../pages/CartPage';

// Định nghĩa kiểu cho các fixture
type PageFixtures = {
  homePage: HomePage;
  searchPage: SearchPage;
  productPage: ProductDetailPage;
  cartPage: CartPage;
};

// Mở rộng test với các page object sẵn sàng dùng
export const test = base.extend<PageFixtures>({
  // Fixture: homePage - tự động mở trang chủ trước mỗi test
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await use(homePage);
  },

  // Fixture: searchPage - chỉ khởi tạo, không tự navigate
  searchPage: async ({ page }, use) => {
    await use(new SearchPage(page));
  },

  // Fixture: productPage - chỉ khởi tạo, không tự navigate
  productPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },

  // Fixture: cartPage - chỉ khởi tạo, không tự navigate
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

// Re-export expect để dùng cùng với custom test
export { expect };
