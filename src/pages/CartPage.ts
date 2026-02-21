// pages/cart.page.ts
import { Page } from '@playwright/test';

export class CartPage {
  constructor(public page: Page) {}

  async open() {
    await this.page.getByRole('link', { name: /^Shopping cart/ }).first().click();
  }

  async agreeTerms() {
    await this.page.check('#termsofservice');
  }

  async checkout() {
    await this.page.click('#checkout');
    await this.page.click('input[value="Checkout as Guest"]');
  }

  async itemsCount() {
    return this.page.locator('.cart-item-row').count();
  }
}
