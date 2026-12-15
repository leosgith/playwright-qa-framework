import { test, expect } from '../../fixtures/test';
import { PASSWORD, users } from '../../data/users';

test.describe('login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard, PASSWORD);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked-out user is rejected with a clear error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut, PASSWORD);
    await loginPage.expectError(/locked out/i);
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.standard, 'not_the_password');
    await loginPage.expectError(/do not match/i);
  });

  test('empty credentials show a validation error', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await loginPage.expectError(/username is required/i);
  });
});
