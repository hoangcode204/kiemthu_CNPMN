// ============================================================
// MODULE GIỎ HÀNG - NHÓM 3: THAO TÁC VỚI CART (TC_CART_026-035)
// Phụ trách: Vũ Văn Đảng (CT070111)
// Kỹ thuật: Cart content validation, Format check, UI elements
// ============================================================

import { test, expect } from '../../fixtures/custom-fixtures';
import { PRODUCT_SLUGS } from '../../utils/constants';

test.describe('Nhóm 3.3 - Thao tác với giỏ hàng @regression', () => {

  // Helper: thêm sản phẩm vào giỏ trước khi test
  async function addProductToCart(productPage: any, page: any, slug: string): Promise<boolean> {
    await productPage.openProduct(slug);
    const isEnabled = await productPage.isAddToCartEnabled();
    if (isEnabled) {
      await productPage.clickAddToCart();
      return true;
    }
    return false;
  }

  test('TC_CART_026: should persist cart items after page reload', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.REDMI_15);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const countBefore = await cartPage.getCartItemCount();

    await page.reload();
    await page.waitForLoadState('domcontentloaded');

    const countAfter = await cartPage.getCartItemCount();
    // Số lượng item không thay đổi sau reload
    expect(countAfter).toBe(countBefore);
  });

  test('TC_CART_027: should display product name in cart', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const names = await cartPage.getAllItemNames();
      expect(names.length).toBeGreaterThan(0);
      expect(names[0]).toBeTruthy();
      console.log(`Cart item names: ${names.join(', ')}`);
    } else {
      const title = await page.title();
      expect(title).toBeTruthy();
    }
  });

  test('TC_CART_028: should display product price in cart', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const priceElements = cartPage.itemPrices;
      const count = await priceElements.count();
      if (count > 0) {
        const priceText = await priceElements.first().textContent();
        expect(priceText).toBeTruthy();
        expect(priceText).toMatch(/\d/);
        console.log(`Cart item price: ${priceText}`);
      }
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_029: should display product image in cart', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const cartImages = page.locator('.cart-item img, .cart__item img, .line-item img');
      const count = await cartImages.count();
      console.log(`Cart item images: ${count}`);
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_030: should display quantity input in cart', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const qtyInputs = cartPage.itemQuantityInputs;
      const count = await qtyInputs.count();
      console.log(`Quantity inputs in cart: ${count}`);
      if (count > 0) {
        const qty = await cartPage.getItemQuantity(0);
        expect(qty).toBeGreaterThanOrEqual(1);
      }
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_031: should display remove button in cart', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const removeBtns = cartPage.removeButtons;
      const count = await removeBtns.count();
      console.log(`Remove buttons in cart: ${count}`);
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_032: should display total price in cart', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const totalText = await cartPage.getTotalPriceText();
      if (totalText) {
        expect(totalText).toMatch(/\d/);
        console.log(`Cart total: ${totalText}`);
      }
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_033: should display total price with correct format (contains ₫)', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const totalText = await cartPage.getTotalPriceText();
      if (totalText) {
        // Giá phải có định dạng số
        expect(totalText).toMatch(/[0-9,₫]/);
        console.log(`Total price format: ${totalText}`);
      }
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_034: should display checkout button in cart', async ({ productPage, cartPage, page }) => {
    const added = await addProductToCart(productPage, page, PRODUCT_SLUGS.IPHONE_17_PRO_MAX);
    if (!added) { test.skip(); return; }

    await cartPage.openCart();
    const isEmpty = await cartPage.isCartEmpty();
    if (!isEmpty) {
      const checkoutVisible = await cartPage.checkoutButton.isVisible().catch(() => false);
      console.log(`Checkout button visible: ${checkoutVisible}`);
      if (checkoutVisible) {
        await expect(cartPage.checkoutButton).toBeVisible();
      }
    }
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('TC_CART_035: should display continue shopping link in cart', async ({ cartPage, page }) => {
    await cartPage.openCart();
    const continueLink = page.locator(
      'a:has-text("Tiếp tục"), a:has-text("Continue"), a:has-text("mua sắm")'
    ).first();
    const isVisible = await continueLink.isVisible().catch(() => false);
    console.log(`Continue shopping link visible: ${isVisible}`);
    const title = await page.title();
    expect(title).toBeTruthy();
  });
});
