import { expect, test } from '@playwright/test';
const message = 'A thoughtful question about building dependable software.';
async function fillContact(page: import('@playwright/test').Page) {
  await page.getByLabel('Your name').fill('Alex Morgan');
  await page.getByLabel('Email address').fill('alex@example.com');
  await page.getByLabel('Phone number').fill('+1 (202) 555-0123');
  await page.getByLabel('What would you like to share?').fill(message);
}
test('main routes have a page identity and working navigation', async ({ page }) => {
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
test('social profiles are highlighted in four places with correct accessible links', async ({
  page,
}) => {
  await page.goto('/');
  const profiles = [
    ['LinkedIn', 'https://linkedin.com/in/aahanashuka0204'],
    ['GitHub', 'https://github.com/Aahana-0204'],
    ['LeetCode', 'https://leetcode.com/aahanashukla2'],
    ['CodeChef', 'https://www.codechef.com/users/aahanashukla2'],
    ['GeeksforGeeks', 'https://www.geeksforgeeks.org/profile/aahanaiiii6'],
  ];
  for (const placement of ['hero', 'garden', 'conversation', 'footer']) {
    const group = page.locator(`[data-profile-placement="${placement}"]`);
    await expect(group).toHaveCount(1);
    for (const [label, href] of profiles) {
      const link = group.locator(`a[href="${href}"]`);
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAccessibleName(new RegExp(label));
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(
    await page
      .locator('.botanical')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe('none');
});

test('verified projects, animated filters, and client source privacy', async ({ page }) => {
  await page.goto('/work');
  await expect(page.locator('.work-card')).toHaveCount(5);
  await expect(page.locator('.work-card').first()).toHaveClass(/is-featured/);
  await expect(page.locator('.work-card').first().locator('h3')).toContainText('Mehta ControlDesk');
  for (const [name, count] of [
    ['AI', 2],
    ['CRM', 3],
    ['Full Stack', 5],
    ['Web App', 5],
    ['All', 5],
  ] as const) {
    await page.getByRole('button', { name, exact: true }).click();
    await expect(page.locator('.work-card')).toHaveCount(count);
    await expect(page.getByRole('button', { name, exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  }
  await expect(page.locator('.mehta-controldesk .card-actions a')).toHaveCount(1);
  await expect(page.getByRole('link', { name: /live demo/i })).toHaveCount(3);
  for (const slug of ['mehta-controldesk', 'bizgenix-crm-website']) {
    await expect(page.locator(`.${slug} .project-external`)).toHaveCount(0);
    await expect(page.locator(`.${slug} .browser-chrome`)).not.toContainText(
      /vercel.app|bizgenix.ai/,
    );
  }
  await page.getByRole('link', { name: 'Explore Mehta ControlDesk case study' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mehta ControlDesk');
  await expect(page.locator('.case-links')).toHaveCount(0);
  await expect(page.locator('.case-features')).toContainText('Read-only TallyPrime');
  await expect(page.locator('.case-preview-caption')).toContainText(
    'Mehta ControlDesk project preview',
  );
  await expect(page.getByRole('tab')).toHaveCount(0);
  await page.locator('.next-project a').click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('GrowEasy');
  await expect(page.getByRole('tabpanel')).toContainText('Choose a CSV');
  const tab = page.getByRole('tab').first();
  await tab.focus();
  await tab.press('End');
  await expect(page.getByRole('tab').last()).toBeFocused();
  await expect(page.getByRole('tabpanel')).toContainText('Review imported');
  await page.goto('/work/bizgenix-crm-website');
  await expect(page.locator('.case-links')).toHaveCount(0);
  await expect(page.locator('.case-showcase img')).toBeVisible();
  await expect(page.locator('.case-features')).toContainText(
    'Separate demo and pricing enquiry flows',
  );
});

test('existing case studies retain their details and architecture', async ({ page }) => {
  await page.goto('/work/showspark');
  await expect(
    page.getByRole('link', { name: 'ShowSpark live demo', exact: true }),
  ).toHaveAttribute('href', 'https://showspark.vercel.app');
  await page.getByRole('tab', { name: 'Discovery Netflix Eureka' }).click();
  await expect(page.getByRole('tabpanel')).toContainText('Service discovery');
  await page.getByRole('tab', { name: 'Discovery Netflix Eureka' }).press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Services Spring Boot' })).toBeFocused();
  await page.locator('.next-project a').click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('LAW-AI');
  await expect(page.locator('.project-flow')).toBeVisible();
  await expect(page.locator('.case-bullets')).toContainText('500+');
});

test('natural photo, counters, sticky header, and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const portrait = page.locator('.natural-portrait img');
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveJSProperty('naturalWidth', 342);
  expect(await portrait.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain(
    'portrait-natural.webp',
  );
  await expect(portrait).toHaveAttribute('src', /portrait-natural.jpg$/);
  await page.locator('.portfolio-stats').scrollIntoViewIfNeeded();
  await expect(page.locator('.portfolio-stats strong')).toHaveText(['5', '300+', '2']);
  await expect(page.locator('.site-header')).toHaveClass(/is-scrolled/);
  expect(await page.locator('.site-header').evaluate((el) => getComputedStyle(el).position)).toBe(
    'sticky',
  );
  await expect(page.locator('.animated-role')).toContainText('Software engineer');
  await page.getByRole('button', { name: 'Back to top' }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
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
test('contact validates phone and includes sender details in the submission', async ({ page }) => {
  await page.goto('/contact');
  await fillContact(page);
  await page.getByLabel('Phone number').fill('invalid phone');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByLabel('Phone number')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('Phone number')).toBeFocused();
  await page.getByLabel('Phone number').fill('+1 (202) 555-0123');
  await page.route('**/api/contact', async (route) => {
    expect(route.request().postDataJSON()).toMatchObject({
      name: 'Alex Morgan',
      email: 'alex@example.com',
      phone: '+1 (202) 555-0123',
      message,
    });
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Message received.' }),
    });
  });
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('.form-status.success')).toContainText('Message received.');
  await expect(page.getByLabel('Phone number')).toHaveValue('');
  await page.goto('/');
  await expect(page.locator('.conversation-messagebox textarea')).toBeVisible();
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
  test.setTimeout(90000);
  for (const width of [320, 360, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      '/',
      '/work',
      '/work/mehta-controldesk',
      '/work/groweasy-csv-importer',
      '/work/bizgenix-crm-website',
      '/work/showspark',
      '/work/law-ai',
      '/about',
      '/experience',
      '/contact',
    ]) {
      await page.goto(path);
      await page.getByRole('heading', { level: 1 }).waitFor();
      const demos =
        path === '/' || path === '/work'
          ? 3
          : ['/work/groweasy-csv-importer', '/work/showspark', '/work/law-ai'].includes(path)
            ? 1
            : 0;
      await expect(page.getByRole('link', { name: /live demo/i })).toHaveCount(demos);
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
