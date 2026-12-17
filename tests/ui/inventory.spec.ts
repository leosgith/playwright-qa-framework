import { test, expect } from '../../fixtures/test';

test.describe('inventory', () => {
  test('sorting by price low-to-high actually orders prices', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorting by name Z-to-A reverses alphabetical order', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('za');
    const names = await loggedInInventory.itemNames.allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('adding two items updates the cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart('Sauce Labs Backpack');
    await loggedInInventory.addToCart('Sauce Labs Bike Light');
    await expect(loggedInInventory.cartBadge).toHaveText('2');
  });
});
