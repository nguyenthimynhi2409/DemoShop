// pages/product.page.ts
import { expect, Page } from "@playwright/test";

export type ProductProperty = {
  required: boolean;
  name: string;
  type: "input" | "radio" | "select";
  value: string | number;
  options?: Array<string | number>;
};

export type CatalogProperty = {
  category: string;
  subCategory?: string | null;
};

export type Product = {
  id?: number;
  name: string;
  catalog: CatalogProperty;
  property?: ProductProperty[];
};

export type Products = Array<Product>;

export class ProductPage {
  constructor(public page: Page) {}

  async selectProduct(name: string) {
    await this.page.getByRole("link", { name, exact: true }).first().click();
  }

  async addToCart() {
    await this.page.locator('[id^="add-to-cart-button-"]').click();
  }

  async configureProperties(properties: ProductProperty[] = []) {
    for (const property of properties) {
      if (
        !property.required &&
        (property.value === "" ||
          property.value === null ||
          property.value === undefined)
      ) {
        continue;
      }

      if (property.type === "input") {
        await this.fillInputProperty(property);
      } else if (property.type === "radio") {
        await this.checkRadioProperty(property);
      } else if (property.type === "select") {
        await this.selectDropdownProperty(property);
      } else if (property.type === "color") {
        await this.checkColorProperty(property);
      }
    }
  }

  async addConfiguredProduct(product: Product) {
    await this.selectProduct(product.name);
    await this.configureProperties(product.property);
    await this.addToCart();
    await this.page.waitForResponse(
      (r) => r.url().includes("/addproducttocart") && r.status() === 200,
    );
  }

  private async fillInputProperty(property: ProductProperty) {
    const value = String(property.value);
    await this.page
      .locator(`input[id*="${property.name}" i]`)
      .first()
      .fill(value);
  }

  private async checkRadioProperty(property: ProductProperty) {
    const value = String(property.value);
    const radio = this.page
      .getByRole("radio", { name: new RegExp(value, "i") })
      .first();
    if (await radio.count()) {
      await radio.check();
      return;
    }

    await this.page.locator(`label:has-text("${value}")`).first().click();
  }

  private async checkColorProperty(property: ProductProperty) {
    const value = String(property.value);
    await this.page
      .locator(`label:has(.color-container[title="${value}" i])`)
      .click();

    const radio = this.page.locator(
      `label:has(.color-container[title="${value}" i]) input[type="radio"]`,
    );

    await expect(radio).toBeChecked();
  }

  private async selectDropdownProperty(property: ProductProperty) {
    const value = String(property.value);
    const labelledSelect = this.page
      .getByLabel(new RegExp(property.name, "i"))
      .first();
    if (await labelledSelect.count()) {
      await labelledSelect.selectOption({ label: value });
      return;
    }

    await this.page
      .locator('select[id^="product_attribute_"]')
      .first()
      .selectOption({ label: value });
  }
}
