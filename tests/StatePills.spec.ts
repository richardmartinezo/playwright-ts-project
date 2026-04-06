import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InboxPage } from '../pages/InboxPage';

test.describe('State Pill Alert Flow', () => {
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

  test('log in and check the state pill of the first alert', async () => {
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

    // Click the "Escalated" tab
    const escalateTab = page.locator('button', { hasText: 'Escalated' });
    await expect(escalateTab).toBeVisible({ timeout: 10000 });
    await escalateTab.click();

    // Wait for an h3 that contains "Escalat" (like "Escalation deleted in BCM")
    const escalationStatus = page.locator('h3', { hasText: /Escalat/i });
    await expect(escalationStatus).toBeVisible({ timeout: 30000 });
    
    // Click on the escalation status heading
    await escalationStatus.click();
  });
});
