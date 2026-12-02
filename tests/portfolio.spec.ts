import { expect, test } from '@playwright/test';
const message = 'A thoughtful question about building dependable software.';
async function fillContact(page: import('@playwright/test').Page) {
  await page.getByLabel('Your name').fill('Alex Morgan');
  await page.getByLabel('Email address').fill('alex@example.com');
  await page.getByLabel('What would you like to share?').fill(message);
}
test('all seven routes have a page identity and working navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Aahana');
  for (const [label, path, title] of [
    ['Work', '/work', 'Selected Work'],
    ['About', '/about', 'About'],
    ['Experience', '/experience', 'Experience'],
    ['Contact', '/contact', 'Conversation'],
    ['Home', '/', 'Software Engineer'],
  ]) {
    await page.getByRole('navigation').getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(path === '/' ? '/$' : `${path}$`));
    await expect(page).toHaveTitle(new RegExp(title));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
  await page.goto('/experience');
  await expect(page.getByRole('heading', { name: 'Bizgenix AI Solutions' })).toBeVisible();
  expect(errors).toEqual([]);
});
test('work filters, case studies, architecture, and next project', async ({ page }) => {
  await page.goto('/work');
  await expect(page.locator('.work-card')).toHaveCount(2);
  await page.getByRole('button', { name: 'Systems', exact: true }).click();
  await expect(page.locator('.work-card')).toHaveCount(1);
  await expect(page.locator('.work-card h3')).toContainText('ShowSpark');
  await page.getByRole('button', { name: 'Applied AI', exact: true }).click();
  await expect(page.locator('.work-card h3')).toContainText('LAW-AI');
  await page.getByRole('button', { name: 'All work', exact: true }).click();
  await page.getByRole('link', { name: 'Explore ShowSpark case study' }).click();
  await expect(page).toHaveURL(/\/work\/showspark$/);
  await expect(page.getByRole('link', { name: 'Live application' })).toHaveAttribute(
    'href',
    'https://showspark.vercel.app',
  );
  await page.getByRole('tab', { name: 'Discovery Netflix Eureka' }).click();
  await expect(page.getByRole('tabpanel')).toContainText('Service discovery');
  await page.getByRole('tab', { name: 'Discovery Netflix Eureka' }).press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Services Spring Boot' })).toBeFocused();
  await page.locator('.next-project a').click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('LAW-AI');
  await expect(page.locator('.legal-pipeline')).toBeVisible();
});
test('resume delivers the actual PDF and theme persists across routes', async ({ page }) => {
  await page.goto('/');
  const r = await page.request.get('/Aahana_Shukla_Resume.pdf');
  expect(r.headers()['content-type']).toContain('application/pdf');
  expect((await r.body()).subarray(0, 5).toString()).toBe('%PDF-');
  const pending = page.waitForEvent('download');
  await page.locator('.resume-link').click();
  expect((await pending).suggestedFilename()).toContain('Resume');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'About', exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
});
test('mobile menu supports Escape, focus return, and page navigation', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Open menu' });
  await trigger.click();
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole('navigation').getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});
test('contact clears corrected errors and maps server field errors', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByLabel('Your name')).toBeFocused();
  await expect(page.locator('[aria-invalid=true]')).toHaveCount(3);
  await fillContact(page);
  await expect(page.locator('[aria-invalid=true]')).toHaveCount(0);
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Please check your email.',
        errors: { email: ['Please use a valid email.'] },
      }),
    }),
  );
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByLabel('Email address')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('Email address')).toBeFocused();
  await expect(page.locator('.field-error')).toContainText('Please use a valid email.');
});
test('HTML HTTP 200 never claims delivery or clears input', async ({ page }) => {
  await page.goto('/contact');
  await fillContact(page);
  await page.route('**/api/contact', (r) =>
    r.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<!doctype html><title>Wrong route</title>',
    }),
  );
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('.form-status.error')).toContainText('confirm delivery');
  await expect(page.getByLabel('Your name')).toHaveValue('Alex Morgan');
  await expect(page.getByRole('button', { name: 'Send message', exact: true })).toBeEnabled();
});
test('contact loading, success, and delivery failure states', async ({ page }) => {
  await page.goto('/contact');
  await fillContact(page);
  await page.route('**/api/contact', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Message received. A confirmation is on its way.' }),
    });
  });
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Sending your message…' })).toBeDisabled();
  await expect(page.locator('.form-status.success')).toContainText('Message received.');
  await expect(page.getByLabel('Your name')).toHaveValue('');
  await page.getByRole('button', { name: 'Dismiss notification' }).click();
  await page.unroute('**/api/contact');
  await fillContact(page);
  await page.route('**/api/contact', (r) =>
    r.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Email is temporarily unavailable. Please email me directly.',
      }),
    }),
  );
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('.form-status.error')).toContainText('temporarily unavailable');
  await expect(page.getByLabel('Your name')).toHaveValue('Alex Morgan');
});
test('missing routes have noindex and a useful return link', async ({ page }) => {
  await page.goto('/missing-page');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('off-script');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex,follow');
  await expect(page).toHaveTitle(/Page not found/);
  await page.getByRole('link', { name: 'Back to the portfolio' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Aahana');
  await page.goto('/work/not-a-project');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('off-script');
});
test('all pages reflow on small screens and enlarged text', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      '/',
      '/work',
      '/work/showspark',
      '/work/law-ai',
      '/about',
      '/experience',
      '/contact',
    ]) {
      await page.goto(path);
      await page.getByRole('heading', { level: 1 }).waitFor();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        `${path} at ${width}px`,
      ).toBe(true);
    }
  }
  await page.setViewportSize({ width: 375, height: 812 });
  for (const path of ['/', '/work', '/contact']) {
    await page.goto(path);
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      `${path} at enlarged text`,
    ).toBe(true);
  }
});
