import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await test.step('Search sarees', async()=> {

  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('sarees');
  await page.getByRole('button', { name: 'sarees for women latest design 500' }).click();
  });
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Sponsored Ad - Elevate your' }).click();
  const page2 = await page2Promise;
  await expect(page2.locator('#desktop-breadcrumbs_feature_div')).toContainText('Clothing & Accessories›Women›Western Wear›Shrugs');
});