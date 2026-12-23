// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Automation Exercise/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');

  // Click the Cart link.
  await page.getByRole('link', { name: 'Cart' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('add to cart', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');
  // await page.getByRole('button', { name: 'Consent' }).click();
  await page.getByText('Add to cart').first().click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await page.getByRole('link', { name: ' Cart' }).click();
});