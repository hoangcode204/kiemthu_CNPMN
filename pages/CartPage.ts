// ============================================================
// CART PAGE - Trang giỏ hàng
// Phụ trách: Vũ Văn Đảng (CT070111)
// ============================================================

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  // Cart items
  readonly cartItems: Locator;
  readonly emptyCartMessage: Locator;
  readonly cartTitle: Locator;

  // Từng item trong giỏ
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly itemQuantityInputs: Locator;
  readonly removeButtons: Locator;

  // Tổng tiền
  readonly totalPrice: Locator;
  readonly subtotalPrice: Locator;

  // Nút hành động
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  // Header cart icon (để kiểm tra badge)
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);

    // Cart items
    this.cartItems = page.locator('.cart-item, .cart__item, tr.cart-item, .line-item');
    this.emptyCartMessage = page.locator(
      '.cart-empty, .cart__empty, p:has-text("giỏ hàng trống"), p:has-text("Giỏ hàng trống"), p:has-text("empty")'
    ).first();
    this.cartTitle = page.locator('h1:has-text("Giỏ hàng"), h1:has-text("Cart"), .cart-title').first();

    // Item details
    this.itemNames = page.locator('.cart-item__title, .cart__item-title, .product-title, td.product-name');
    this.itemPrices = page.locator('.cart-item__price, .cart__item-price, .price');
    this.itemQuantityInputs = page.locator('input[name="updates[]"], input.quantity, .cart-item__quantity input');
    this.removeButtons = page.locator(
      'a[href*="change?line"], button.remove, .cart-item__remove, a:has-text("Xóa"), button:has-text("×")'
    );

    // Tổng tiền
    this.totalPrice = page.locator('.cart-total, .cart__total, .total-price, tfoot .price').first();
    this.subtotalPrice = page.locator('.cart-subtotal, .subtotal, .cart__subtotal').first();

    // Nút hành động
    this.checkoutButton = page.locator(
      'button:has-text("Thanh toán"), button[name="checkout"], input[name="checkout"], .btn-checkout'
    ).first();
    this.continueShoppingButton = page.locator(
      'a:has-text("Tiếp tục mua"), a:has-text("Continue shopping"), .continue-shopping'
    ).first();

    // Badge giỏ hàng trên header
    this.cartBadge = page.locator('a[href="/cart"] .count, .cart-count, .cart-icon .count').first();
  }

  /**
   * Mở trang giỏ hàng
   */
  async openCart(): Promise<void> {
    await this.goto('/cart');
  }

  /**
   * Lấy số lượng item trong giỏ hàng
   */
  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Lấy tên sản phẩm theo index
   */
  async getItemName(index: number): Promise<string> {
    const text = await this.itemNames.nth(index).textContent();
    return text?.trim() || '';
  }

  /**
   * Lấy tất cả tên sản phẩm trong giỏ
   */
  async getAllItemNames(): Promise<string[]> {
    const names: string[] = [];
    const count = await this.itemNames.count();
    for (let i = 0; i < count; i++) {
      const name = await this.itemNames.nth(i).textContent();
      if (name) names.push(name.trim());
    }
    return names;
  }

  /**
   * Lấy số lượng của item theo index
   */
  async getItemQuantity(index: number): Promise<number> {
    const value = await this.itemQuantityInputs.nth(index).inputValue();
    return parseInt(value) || 0;
  }

  /**
   * Cập nhật số lượng item
   */
  async updateItemQuantity(index: number, quantity: number): Promise<void> {
    const input = this.itemQuantityInputs.nth(index);
    await input.fill(String(quantity));
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1500);
  }

  /**
   * Xóa item theo index
   */
  async removeItem(index: number): Promise<void> {
    await this.removeButtons.nth(index).click();
    await this.page.waitForTimeout(1500);
  }

  /**
   * Lấy text tổng tiền
   */
  async getTotalPriceText(): Promise<string> {
    try {
      const text = await this.totalPrice.textContent({ timeout: 5000 });
      return text?.trim() || '';
    } catch {
      return '';
    }
  }

  /**
   * Kiểm tra giỏ hàng có trống không
   */
  async isCartEmpty(): Promise<boolean> {
    const count = await this.cartItems.count();
    return count === 0;
  }

  /**
   * Lấy số badge giỏ hàng trên header
   */
  async getCartBadgeCount(): Promise<number> {
    try {
      const text = await this.cartBadge.textContent({ timeout: 3000 });
      return parseInt(text?.trim() || '0') || 0;
    } catch {
      return 0;
    }
  }

  /**
   * Click nút Thanh toán
   */
  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await this.waitForLoad();
  }
}
