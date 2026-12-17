import { test, expect } from '../../fixtures/test';

test('full checkout flow completes an order', async ({ loggedInInventory, checkoutPage, page }) => {
  await loggedInInventory.addToCart('Sauce Labs Backpack');
  await loggedInInventory.openCart();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

  await checkoutPage.startCheckout();
  await checkoutPage.fillCustomerInfo('Leo', 'Test', 'M4B 1B3');
  await checkoutPage.finish();
  await checkoutPage.expectComplete();
});

test('checkout requires customer info', async ({ loggedInInventory, checkoutPage, page }) => {
  await loggedInInventory.addToCart('Sauce Labs Onesie');
  await loggedInInventory.openCart();
  await checkoutPage.startCheckout();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('[data-test="error"]')).toContainText(/first name is required/i);
});
