import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InboxPage } from '../pages/InboxPage';

test.describe('Review Alert Flow', () => {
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

  test('log in and set for review', async () => {
    // Navigate to login page
    await loginPage.goto();

    // Perform login
    await loginPage.login(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);

    // Wait for signals list container to appear
    const alertList = page.locator('ul[aria-label="signals list"]');
    await expect(alertList).toBeVisible({ timeout: 30000 });

    // Grab the first alert for reference (optional)
    const firstAlert = alertList.locator('div[id]').first();
    await expect(firstAlert).toBeVisible({ timeout: 10000 });

    // FIX: The Escalate button is outside the list, locate it globally
    const escalateBtn = page.locator('button', { hasText: 'Needs Review' });
    await expect(escalateBtn).toBeVisible({ timeout: 10000 });
    await escalateBtn.click();

    const forReviewBtn = page.locator('button', { hasText: 'For Review' });
    await expect(forReviewBtn).toBeVisible({ timeout: 10000 });
    await forReviewBtn.click();
     await expect(forReviewBtn).toBeVisible({ timeout: 30000 });
    
  });
});
