import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(process.env.BASE_URL as string, {
      waitUntil: 'networkidle'
    });
  }

  async login(username: string, password: string) {
    await this.page.fill('#email', username);
    await this.page.fill('#password', password);
    await this.page.click('button:has-text("Login")');
  }

  async assertSuccessfulLogin() {
    const inboxContainer = this.page.locator('ul[aria-label="signals list"]');
    await inboxContainer.waitFor({ state: 'visible', timeout: 30000 });
  }

  async assertLoginError() {
    // Adjust selector if your actual error message text differs
    const errorMessage = this.page.getByText('User or Password Invalid', {
      exact: true,
    });

    await expect(errorMessage).toBeVisible({ timeout: 5000 });
  }
}
