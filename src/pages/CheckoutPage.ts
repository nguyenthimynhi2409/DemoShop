// pages/checkout.page.ts
import { Page, expect } from "@playwright/test";

type BillingData = {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  state: string;
  city: string;
  address1: string;
  zipPostalCode: string;
  phoneNumber: string;
};

export class CheckoutPage {
  constructor(public page: Page) {}

  async fillBilling(billing: BillingData) {
    await this.page.fill("#BillingNewAddress_FirstName", billing.firstName);
    await this.page.fill("#BillingNewAddress_LastName", billing.lastName);
    await this.page.fill("#BillingNewAddress_Email", billing.email);
    await this.page.selectOption(
      "#BillingNewAddress_CountryId",
      billing.country,
    );
    await this.page.waitForResponse(
      (r) => r.url().includes("/country") && r.status() === 200,
    );
    await this.page.selectOption(
      "#BillingNewAddress_StateProvinceId",
      billing.state,
    );
    await this.page.fill("#BillingNewAddress_City", billing.city);
    await this.page.fill("#BillingNewAddress_Address1", billing.address1);
    await this.page.fill(
      "#BillingNewAddress_ZipPostalCode",
      billing.zipPostalCode,
    );
    await this.page.fill("#BillingNewAddress_PhoneNumber", billing.phoneNumber);
    await this.page.click('#billing-buttons-container input[value="Continue"]');
    await this.page.waitForResponse(
      (r) => r.url().includes("/checkout") && r.status() === 200,
    );
  }

  async confirmShippingAddress() {
    await this.page.click(
      '#shipping-buttons-container input[value="Continue"]',
    );
    await this.page.waitForResponse(
      (r) => r.url().includes("/checkout") && r.status() === 200,
    );
  }

  async confirmShippingMethod() {
    await this.page.click(
      '#shipping-method-buttons-container input[value="Continue"]',
    );
    await this.page.waitForResponse(
      (r) => r.url().includes("/checkout") && r.status() === 200,
    );
  }

  async choosePayment() {
    await this.page.click(
      '#payment-method-buttons-container input[value="Continue"]',
    );
    await this.page.waitForResponse(
      (r) => r.url().includes("/checkout") && r.status() === 200,
    );
  }

  async confirmPayment() {
    await this.page.click(
      '#payment-info-buttons-container input[value="Continue"]',
    );
    await this.page.waitForResponse(
      (r) => r.url().includes("/checkout") && r.status() === 200,
    );
  }

  async confirmOrder() {
    await this.page.click(
      '#confirm-order-buttons-container input[value="Confirm"]',
    );
  }

  async assertOrderComplete() {
    await expect(this.page.locator(".order-completed")).toBeVisible();
    await this.page.click('input[value="Continue"]');
    await expect(this.page.locator(".cart-qty")).toHaveText("(0)");
  }

  async completeCheckout(billing: BillingData) {
    await this.fillBilling(billing);
    await this.confirmShippingAddress();
    await this.confirmShippingMethod();
    await this.choosePayment();
    await this.confirmPayment();
    await this.confirmOrder();
  }
}
