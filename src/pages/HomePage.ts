// pages/home.page.ts
import { Page } from '@playwright/test';

export class HomePage {
  constructor(public page: Page) {}

  async goto() {
    await this.page.goto('https://demowebshop.tricentis.com/');
  }

  async openCategory(category: string) {
    await this.page.getByRole('link', { name: category, exact: true }).first().click();
  }

  async openSubCategory(subCategory: string) {
    await this.page.getByRole('link', { name: subCategory, exact: true }).first().click();
  }
}
