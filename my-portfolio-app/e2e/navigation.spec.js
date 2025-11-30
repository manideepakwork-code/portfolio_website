import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should navigate between pages', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to About
    await page.getByText('About').click();
    await expect(page).toHaveURL(/.*about/);
    
    // Navigate to Projects
    await page.getByText('Projects').click();
    await expect(page).toHaveURL(/.*projects/);
    
    // Navigate to Contact
    await page.getByText('Contact').click();
    await expect(page).toHaveURL(/.*contact/);
  });

  test('should toggle theme', async ({ page }) => {
    await page.goto('/');
    const themeButton = page.getByLabel(/switch to/i);
    await themeButton.click();
    // Theme should be toggled (check for dark class or similar)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});

