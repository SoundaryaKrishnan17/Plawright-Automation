import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.oracle.com/java/technologies/downloads/');
await page.getByRole('link', { name: 'visit Oracle India' }).click();
await page.goto('https://www.oracle.com/java/technologies/downloads/');
await page.getByRole('link', { name: 'Register' }).click();
await page.goto('https://www.amazon.in/');
await page.getByRole('link', { name: 'Sign in', exact: true }).click();
await page.getByRole('textbox', { name: 'Enter mobile number or email' }).click();
await page.getByRole('textbox', { name: 'Enter mobile number or email' }).fill('90897978345');
await page.getByRole('button', { name: 'Continue' }).click();
await expect(page.locator('#claim-collection-container')).toContainText('Enter mobile number or email');
  
});