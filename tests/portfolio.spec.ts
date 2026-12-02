import { expect, test } from '@playwright/test';
test('desktop: content, resume, theme, architecture, and form states', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Thoughtful code.');
  await expect(page.getByRole('heading', { name: 'Bizgenix AI Solutions' })).toBeAttached();
  const pdf = await page.request.get('/Aahana_Shukla_Resume.pdf');
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.reload();
  expect(await page.locator('html').getAttribute('data-theme')).toBe('dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await page.getByRole('tab', { name: 'Discovery Netflix Eureka' }).click();
  await expect(page.getByRole('tabpanel')).toContainText('Service discovery');
  await page.getByRole('tab', { name: 'Discovery Netflix Eureka' }).press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Services Spring Boot' })).toBeFocused();
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByLabel('Your name')).toBeFocused();
  await expect(page.getByText('Please enter at least 2 characters.')).toBeVisible();
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Message received. A confirmation is on its way to your inbox.',
      }),
    }),
  );
  await page.getByLabel('Your name').fill('Alex Morgan');
  await page.getByLabel('Email address').fill('alex@example.com');
  await page
    .getByLabel('What are you working on?')
    .fill('I would like to discuss a software engineering role.');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('.form-status')).toContainText('Message received.');
  expect(errors).toEqual([]);
});
test('mobile: navigation, reduced motion, no horizontal overflow, and 404', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click();
  await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({ path: 'test-results/mobile.png', fullPage: true });
  await page.goto('/missing-page');
  await expect(page.getByRole('heading')).toContainText('off-script');
  await page.getByRole('link', { name: 'Back to the portfolio' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Thoughtful code.');
});
test('contact delivery failures remain recoverable', async ({ page }) => {
  await page.goto('/');
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Email is temporarily unavailable. Please email me directly.',
      }),
    }),
  );
  await page.getByLabel('Your name').fill('Alex Morgan');
  await page.getByLabel('Email address').fill('alex@example.com');
  await page
    .getByLabel('What are you working on?')
    .fill('A test message for a software engineering role.');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('.form-status')).toContainText('temporarily unavailable');
  await expect(page.getByLabel('Your name')).toHaveValue('Alex Morgan');
  await expect(page.getByRole('button', { name: 'Send message', exact: true })).toBeEnabled();
});
