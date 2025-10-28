import { test, expect } from '@playwright/test';

test('EPAM Client Work page navigation and verification', async ({ page, browser }) => {
  // Navigate to https://www.epam.com/
  await page.goto('https://www.epam.com/');

  // Select "Services" from the header menu
  await page.getByRole('link', { name: 'Services' }).click();

  // Click the "Explore Our Client Work" link
  await page.getByRole('link', { name: /Explore Our Client Work/i }).click();

  // Verify that the "Client Work" text is visible on the page
  await expect(page.getByText(/Client Work/i)).toBeVisible();

  // Close the browser
  await browser.close();
});
