// pages/product.page.ts
import { Page } from '@playwright/test';

export class ProductPage {
  constructor(public page: Page) {}

  async selectProduct(name: string) {
    await this.page.getByRole('link', { name, exact: true }).first().click();
  }

  async addToCart() {
    await this.page.locator('[id^="add-to-cart-button-"]').click();
  }
}
