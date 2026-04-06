import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InboxPage } from '../pages/InboxPage';

test.describe('State Pill Alert Flow - Validate Escalated to Case Details', () => {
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

  test('log in, filter escalated alerts, open second alert, and verify case status', async () => {
    // Step 1: Go to login page
    await loginPage.goto();

    // Step 2: Log in
    await loginPage.login(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);

    // Step 3: Wait for signals list container
    const alertList = page.locator('ul[aria-label="signals list"]');
    await expect(alertList).toBeVisible({ timeout: 30000 });

    // 🟨 Step 4: Click "Escalated" tab first
    const escalateTab = page.locator('button', { hasText: 'Escalated' });
    await expect(escalateTab).toBeVisible({ timeout: 10000 });
    await escalateTab.click();
    console.log('✅ Clicked "Escalated" tab.');

    // 🟩 Step 5: Click "See All" tab to show all escalated alerts
    const seeAllItem = page.locator('ul.jss364 li', { hasText: 'See All' });
    await expect(seeAllItem).toBeVisible({ timeout: 10000 });
    await seeAllItem.click();
    console.log('✅ Clicked "See All" to show all escalated alerts.');
    await page.waitForTimeout(2000);

    // Step 6: Click on the second alert in the list
    const secondAlert = alertList.locator('div[id]').nth(1);
    await expect(secondAlert).toBeVisible({ timeout: 10000 });
    await secondAlert.scrollIntoViewIfNeeded();
    await secondAlert.click();
    console.log('✅ Clicked on the second alert.');

    // Step 7: Click the "Escalated to Case" button inside the alert
    const escalateToCaseButton = page.locator('h3', { hasText: 'Escalated to Case' });
    await expect(escalateToCaseButton).toBeVisible({ timeout: 10000 });
    await escalateToCaseButton.click();
    console.log('✅ Clicked "Escalated to Case" button.');

    // Step 9: Verify "Status:" field exists and has data
    const statusContainer = page.locator('p:has(strong:has-text("Status:"))').first();
    await expect(statusContainer).toBeVisible({ timeout: 10000 });

    const statusValue = await page
                        .locator('p:has(strong:has-text("Status:")) >> text=Open')
                        .first()
                        .innerText();
    console.log('Status:', statusValue.trim());
    console.log("Extracted Status Value:", statusValue);

    // Validate it's not empty
    expect(statusValue).not.toBe('');

    // Validate it matches known valid states
    const validStates = ['Open', 'Deleted'];

    expect(validStates).toContain(statusValue);
    console.log(`✅ Status "${statusValue}" is valid.`);

    // Optional: pause for inspection
    await page.pause();
  });
});
