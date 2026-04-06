import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

test('login with hardcoded credentials', async ({ page }) => {
  await page.goto('https://detect-qa.navigate360.com/signals/login?to=/inbox');

  // Fill username & password directly
  await page.locator('#email').fill(process.env.APP_USERNAME!);
  await page.locator('#password').fill(process.env.APP_PASSWORD!);

  // Click the login button
  await page.getByRole('button', { name: /login/i }).click();

  // Wait until inbox loads
  await page.waitForURL('**/inbox');
  await expect(page).toHaveURL(/.*inbox/);
});