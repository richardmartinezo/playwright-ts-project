import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InboxPage } from '../pages/InboxPage';

test.describe('Save Alert Flow', () => {
  let page: Page;
  let loginPage: LoginPage;
  let inboxPage: InboxPage;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    loginPage = new LoginPage(page);
    inboxPage = new InboxPage(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('log in and save first alert dynamically', async () => {
    // Navigate to login page
    await loginPage.goto();

    // Perform login
    await loginPage.login(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);


    const save = page.locator('text="Save"');
    const unsave = page.locator('text="Unsave"');
    await page.pause;
    if (await save.count() > 0) {
      console.log("Save found");
      await expect(save).toBeVisible({ timeout: 10000 });
      await save.click();
    }
    else if (await unsave.count() > 0) {
      console.log("Unsave found");
      await expect(unsave).toBeVisible({ timeout: 10000 });
      await unsave.click();
    }
    else {
      throw new Error("Neither Save nor Unsave button found");
    }
  });
});
