// pages/cart.page.ts
import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(public page: Page) {}

  async open() {
    await this.page.getByRole('link', { name: /^Shopping cart/ }).first().click();
    await expect(this.page).toHaveURL(/cart/, { timeout: 60000 });
  }

  async agreeTerms() {
    await this.page.check('#termsofservice');
  }

  async checkout() {
    await this.page.click('#checkout');
    await this.page.click('input[value="Checkout as Guest"]');
    await expect(this.page).toHaveURL(/onepagecheckout/, { timeout: 60000 });
  }

  async assertItemsCount(expectedCount: number) {
    await expect(this.page.locator('.cart-item-row')).toHaveCount(expectedCount);
  }
}
