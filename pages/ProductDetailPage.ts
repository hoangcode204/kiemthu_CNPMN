// ============================================================
// PRODUCT DETAIL PAGE - Trang chi tiết sản phẩm
// Phụ trách: Đặng Xuân Hùng (CT070129)
// ============================================================

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  // Thông tin sản phẩm
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly productOriginalPrice: Locator;
  readonly productImages: Locator;
  readonly productDescription: Locator;

  // Biến thể sản phẩm
  readonly colorOptions: Locator;
  readonly storageOptions: Locator;

  // Số lượng
  readonly quantityInput: Locator;
  readonly quantityIncrease: Locator;
  readonly quantityDecrease: Locator;

  // Nút hành động
  readonly addToCartButton: Locator;
  readonly buyNowButton: Locator;

  // Breadcrumb & Navigation
  readonly breadcrumb: Locator;
  readonly breadcrumbLinks: Locator;

  // Sản phẩm liên quan
  readonly relatedProducts: Locator;

  constructor(page: Page) {
    super(page);

    // Thông tin sản phẩm
    this.productTitle = page.locator('h1.product-title, h1.product__title, h1').first();
    this.productPrice = page.locator('.product-price .price, .price--sale, .product__price .price, .price').first();
    this.productOriginalPrice = page.locator('.price--compare, .compare-price, del.price').first();
    this.productImages = page.locator('.product-images img, .product__media img, .product-gallery img');
    this.productDescription = page.locator('.product-description, .product__description, .rte').first();

    // Biến thể
    this.colorOptions = page.locator('.color-option, .variant-color, [data-option*="color"], [data-option*="màu"]');
    this.storageOptions = page.locator('.storage-option, .variant-storage, [data-option*="storage"], [data-option*="dung lượng"]');

    // Số lượng
    this.quantityInput = page.locator('input[name="quantity"], input.quantity, .quantity-input').first();
    this.quantityIncrease = page.locator('.quantity-plus, .qty-plus, button[aria-label*="increase"], button[aria-label*="tăng"]').first();
    this.quantityDecrease = page.locator('.quantity-minus, .qty-minus, button[aria-label*="decrease"], button[aria-label*="giảm"]').first();

    // Nút hành động
    this.addToCartButton = page.locator(
      'button:has-text("THÊM VÀO GIỎ"), button:has-text("Thêm vào giỏ"), button[name="add"], .btn-add-to-cart'
    ).first();
    this.buyNowButton = page.locator(
      'button:has-text("Mua ngay"), button:has-text("MUA NGAY"), .btn-buy-now'
    ).first();

    // Breadcrumb
    this.breadcrumb = page.locator('.breadcrumb, nav.breadcrumb, [aria-label="breadcrumb"]').first();
    this.breadcrumbLinks = page.locator('.breadcrumb a, nav.breadcrumb a');

    // Sản phẩm liên quan
    this.relatedProducts = page.locator('.related-products .product-item, .product-recommendations .product-item');
  }

  /**
   * Mở trang chi tiết sản phẩm theo slug
   */
  async openProduct(slug: string): Promise<void> {
    await this.goto(`/products/${slug}`);
  }

  /**
   * Lấy tên sản phẩm
   */
  async getProductName(): Promise<string> {
    const text = await this.productTitle.textContent();
    return text?.trim() || '';
  }

  /**
   * Lấy giá sản phẩm (dạng text)
   */
  async getPriceText(): Promise<string> {
    const text = await this.productPrice.textContent();
    return text?.trim() || '';
  }

  /**
   * Lấy số lượng ảnh sản phẩm
   */
  async getImageCount(): Promise<number> {
    return await this.productImages.count();
  }

  /**
   * Chọn màu sắc theo index
   */
  async selectColor(index: number): Promise<void> {
    const count = await this.colorOptions.count();
    if (index < count) {
      await this.colorOptions.nth(index).click();
    }
  }

  /**
   * Chọn dung lượng theo index
   */
  async selectStorage(index: number): Promise<void> {
    const count = await this.storageOptions.count();
    if (index < count) {
      await this.storageOptions.nth(index).click();
    }
  }

  /**
   * Lấy giá trị số lượng hiện tại
   */
  async getQuantityValue(): Promise<number> {
    const value = await this.quantityInput.inputValue();
    return parseInt(value) || 1;
  }

  /**
   * Tăng số lượng
   */
  async increaseQuantity(): Promise<void> {
    await this.quantityIncrease.click();
  }

  /**
   * Giảm số lượng
   */
  async decreaseQuantity(): Promise<void> {
    await this.quantityDecrease.click();
  }

  /**
   * Click nút Thêm vào giỏ hàng
   */
  async clickAddToCart(): Promise<void> {
    await this.addToCartButton.click();
    // Chờ phản hồi từ server
    await this.page.waitForTimeout(1500);
  }

  /**
   * Lấy danh sách text breadcrumb
   */
  async getBreadcrumbTexts(): Promise<string[]> {
    const texts: string[] = [];
    const count = await this.breadcrumbLinks.count();
    for (let i = 0; i < count; i++) {
      const text = await this.breadcrumbLinks.nth(i).textContent();
      if (text) texts.push(text.trim());
    }
    return texts;
  }

  /**
   * Click vào link breadcrumb theo index
   */
  async clickBreadcrumb(index: number): Promise<void> {
    await this.breadcrumbLinks.nth(index).click();
    await this.waitForLoad();
  }

  /**
   * Kiểm tra nút Add to Cart có hiển thị và enabled không
   */
  async isAddToCartEnabled(): Promise<boolean> {
    try {
      const isVisible = await this.addToCartButton.isVisible({ timeout: 5000 });
      const isEnabled = await this.addToCartButton.isEnabled({ timeout: 5000 });
      return isVisible && isEnabled;
    } catch {
      return false;
    }
  }

  /**
   * Lấy số lượng sản phẩm liên quan
   */
  async getRelatedProductCount(): Promise<number> {
    return await this.relatedProducts.count();
  }
}
