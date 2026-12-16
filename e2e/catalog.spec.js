import { test, expect } from '@playwright/test';

test('opens a work from the catalog and returns', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('.poem-card').first();
  const link = work.getByRole('link').first();
  const title = await link.textContent();
  await link.click();
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await page.goBack();
  await expect(work).toBeVisible();
});

test('opens a Russian tag across languages and can clear unavailable tags', async ({ page }) => {
  await page.goto('/poem/ahmatukaev-proshchenie?lang=ru');
  await page.getByText('вайша', { exact: true }).click();
  await expect(page).toHaveURL(/[&?]lang=all/);
  await expect(page.locator('.poem-card')).toHaveCount(2);
  await page.goto('/?tag=вайша&lang=ce');
  await expect(page.locator('.poem-card')).toHaveCount(0);
  await page.getByText('вайша', { exact: true }).click();
  await expect(page.locator('.poem-card').first()).toBeVisible();
});

test('applies explicit sorts to a text query and persists the date selection', async ({ page }) => {
  await page.goto('/?q=нана&lang=all');
  const sort = page.locator('#sort-by');
  const cards = page.locator('.poem-card__link');
  await expect(sort).toHaveValue('relevance');
  const ranked = await cards.allTextContents();
  await sort.selectOption('alphabetical');
  await expect.poll(() => cards.allTextContents()).not.toEqual(ranked);
  await sort.selectOption('date');
  await expect(page).toHaveURL(/[&?]sort=date/);
  await page.reload();
  await expect(sort).toHaveValue('date');
});

test('resets pagination when the genre filter changes on an author page', async ({ page }) => {
  await page.goto('/author/' + encodeURIComponent('Халкъан') + '?lang=all');
  const cards = page.locator('.poem-card');
  await expect(cards).toHaveCount(24);
  await page.locator('.catalog-grid__pagination button').click();
  await expect(cards).toHaveCount(48);
  await page.locator('.search-bar__type-btn').nth(2).click();
  await expect(cards).toHaveCount(24);
});

test('accepts a legacy tag list and synchronizes a typed query', async ({ page }) => {
  await page.goto('/?tags=вайша,мать&lang=all');
  const selected = page.locator('.search-bar__tags--expanded button[aria-pressed=true]');
  await expect(selected).toHaveCount(2);
  const search = page.locator('.search-bar input');
  await search.fill('нана');
  await expect(page).toHaveURL(/[&?]q=/);
  await page.reload();
  await expect(search).toHaveValue('нана');
});

test('opens a cyrillic author directly and handles a missing route', async ({ page }) => {
  const author = 'Шайхи Арсанукаев';
  await page.goto('/author/' + encodeURIComponent(author));
  await expect(page.getByRole('heading', { name: author })).toBeVisible();
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
    'href',
    new RegExp(encodeURIComponent(author) + '$')
  );
  await page.goto('/poem/inexistant');
  await expect(page.locator('.poem-detail--not-found h1')).toBeVisible();
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
});

test('returns to date order after clearing a relevance search', async ({ page }) => {
  await page.goto('/?lang=all');
  const sort = page.locator('#sort-by');
  const cards = page.locator('.poem-card__link');
  await expect(cards.first()).toBeVisible();
  const recent = await cards.allTextContents();
  await page.locator('.search-bar input').fill('нана');
  await expect(sort).toHaveValue('relevance');
  await sort.selectOption('date');
  await sort.selectOption('relevance');
  await page.locator('.search-bar input').clear();
  await expect(sort).toHaveValue('date');
  await expect.poll(() => cards.allTextContents()).toEqual(recent);
  await expect(page).not.toHaveURL(/[?&]sort=relevance/);
});

test('removes stale previews from a missing page and restores them on return', async ({ page }) => {
  await page.goto('/poem/inexistant');
  await expect(page.locator('.poem-detail--not-found')).toBeVisible();
  const socialUrl = page.locator('meta[property="og:url"]');
  const description = page.locator('meta[name="description"]');
  await expect(socialUrl).toHaveCount(0);
  await expect(description).toHaveCount(0);
  await page.locator('.poem-detail--not-found a').click();
  await expect(socialUrl).toHaveAttribute('content', /\/$/);
  await expect(description).toHaveAttribute('content', /\S/);
});

test('a pending search cannot overwrite a tag link on the same route', async ({ page }) => {
  await page.goto('/?lang=all');
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 3000));
  const input = page.locator('.search-bar input');
  await input.fill('нана');
  await page.locator('.poem-card__tags a').first().click();
  await expect(page).toHaveURL(/[?&]tag=/);
  await page.clock.fastForward(500);
  await expect(page).not.toHaveURL(/[?&]q=/);
  await expect(input).toHaveValue('');
});

test('changing a filter preserves a pending search', async ({ page }) => {
  await page.goto('/?lang=all');
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 3000));
  const input = page.locator('.search-bar input');
  await input.fill('нана');
  await page.locator('#content-language').selectOption('ce');
  await expect(page).toHaveURL(/[?&]lang=ce/);
  await page.clock.fastForward(500);
  await expect(page).toHaveURL(/[?&]q=/);
  await expect(input).toHaveValue('нана');
  await expect(page.locator('.poem-card').first()).toBeVisible();
});
