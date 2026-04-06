import { Page } from '@playwright/test';

export class AlertPage {
  constructor(private readonly page: Page) {}

  async escalateAlert() {
    const escalateButton = this.page.locator('[data-testid="escalate-button"]').first();
    if ((await escalateButton.count()) === 0) {
      console.log('No escalate button found.');
      return false;
    }
    await escalateButton.click();
    return true;
  }
}
