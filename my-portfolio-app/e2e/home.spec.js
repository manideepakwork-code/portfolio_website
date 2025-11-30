import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Home Page', () => {
  test('should load home page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Mani Deepak/);
  });

  test('should display hero section', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Mani Deepak')).toBeVisible();
    await expect(page.getByText('Frontend Engineer')).toBeVisible();
  });

  test('should have accessible navigation', async ({ page }) => {
    await page.goto('/');
    await injectAxe(page);
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  });

  test('should navigate to projects page', async ({ page }) => {
    await page.goto('/');
    await page.getByText('See Projects').click();
    await expect(page).toHaveURL(/.*projects/);
  });
});

