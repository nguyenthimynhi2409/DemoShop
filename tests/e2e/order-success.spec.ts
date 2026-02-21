// tests/e2e/order-success.spec.ts
import { test } from "@playwright/test";
import { HomePage } from "../../src/pages/HomePage";
import { ProductPage } from "../../src/pages/ProductPage";
import { CartPage } from "../../src/pages/CartPage";
import { CheckoutPage } from "../../src/pages/CheckoutPage";
import data from "../../src/data/checkout.json";

test("Guest user should place order successfully with valid billing info", async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await test.step("Navigate to product", async () => {
    await home.goto();
    await home.openCategory(data.product.category);
    await home.openSubCategory(data.product.subCategory);
    await product.selectProduct(data.product.name);
  });

  await test.step("Add product to cart", async () => {
    await product.addToCart();
  });

  await test.step("Proceed to checkout", async () => {
    await cart.open();
    await cart.agreeTerms();
    await cart.checkout();
  });

  await test.step("Complete checkout", async () => {
    await checkout.completeCheckout(data.billing);
  });

  await test.step("Verify order success", async () => {
    await checkout.assertOrderComplete();
  });
});
