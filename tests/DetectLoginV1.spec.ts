import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Flow', () => {

  test('should log in successfully with correct credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      process.env.APP_USERNAME!,
      process.env.APP_PASSWORD!
    );

    await loginPage.assertSuccessfulLogin();

    await expect(page).toHaveURL(/.*inbox/);
  });


  test('should show an error message with incorrect username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      'wrong_user@example.com',
      process.env.APP_PASSWORD!
    );

    await loginPage.assertLoginError();

    await expect(page).not.toHaveURL(/.*inbox/);
  });

});
