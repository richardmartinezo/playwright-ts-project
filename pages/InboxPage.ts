import { Page, expect } from '@playwright/test';

export class InboxPage {
  readonly page: Page;
  readonly alertList;

  constructor(page: Page) {
    this.page = page;
    // FIX: Use the correct aria-label for the signals list
    this.alertList = page.locator('ul[aria-label="signals list"]');
  }

  async waitForSignalsList() {
    // Wait for the list to appear and ensure at least one alert exists
    await expect(this.alertList).toBeVisible({ timeout: 30000 });
    const alertCount = await this.alertList.locator('div[id]').count();
    expect(alertCount).toBeGreaterThan(0);
  }
}
