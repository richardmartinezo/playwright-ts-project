import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InboxPage } from '../pages/InboxPage';

test.describe('Metrics Flow', () => {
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

  test('log in and change metrics', async () => {
    // Navigate to login page
    await loginPage.goto();

    // Perform login
    await loginPage.login(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);

    const validDurations = ["7 Days", "30 Days", "60 Days"];

    // Locate the correct selected value: the main metrics dropdown button
    const selectedDurationLocator = page.getByRole('button', {
      name: 'Metrics previous days selector',
    });

    // Inside it, find the span that contains the selected text
    const durationSpan = selectedDurationLocator.locator('.MuiListItemText-primary');

    await expect(durationSpan).toBeVisible();

    const selectedText = (await durationSpan.innerText()).trim();

    // Validate it is one of the allowed durations
    expect(validDurations).toContain(selectedText);

    console.log("Selected metrics duration:", selectedText);
    
  });
});
