import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lang', 'fr'));
});

test('can reach search by keyboard and excludes clipped tag buttons', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Aller au contenu principal' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(page.locator('.search-bar input')).toBeFocused();
  const clipped = page.locator('.search-bar__tags button[inert]').first();
  await expect(clipped).toBeHidden();
  await page.locator('.search-bar__tags-toggle').click();
  await expect(page.locator('.search-bar__tags button[inert]')).toHaveCount(0);
});

test('switches all interface languages and themes, and restores menu focus', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  const hamburger = page.locator('.header__hamburger');
  if (isMobile) await hamburger.click();
  const controls = isMobile ? page.getByRole('dialog') : page.locator('.header__actions-desktop');
  for (const [label, language] of [
    ['CE', 'ce'],
    ['RU', 'ru'],
    ['EN', 'en'],
    ['FR', 'fr'],
  ]) {
    const button = controls.locator('.lang-btn').filter({ hasText: label });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('lang', language);
  }
  const theme = controls.locator('.theme-toggle');
  await theme.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await theme.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  if (isMobile) {
    await page.keyboard.press('Escape');
    await expect(controls).toBeHidden();
    await expect(hamburger).toBeFocused();
  }
});

test('keeps the reader controls available at 200 percent zoom', async ({ page }) => {
  await page.goto('/poem/bezam?lang=fr');
  await page.locator('html').evaluate((html) => {
    html.style.zoom = '2';
  });
  const reader = page.getByRole('main');
  const parallel = reader.getByRole('button', { name: /Lecture côte à côte/ });
  await parallel.click();
  await expect(parallel).toHaveAttribute('aria-pressed', 'true');
  await expect(reader.locator('.poem-detail__parallel-col p[lang="fr"]').first()).toBeVisible();
});
