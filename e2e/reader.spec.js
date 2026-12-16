import { readFileSync } from 'node:fs';
import { WORK_FILES } from '../src/catalogConfig.js';
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lang', 'fr'));
});

test('share, reload and browser history keep the reading language', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', {
      value: async ({ url }) => {
        window.sharedUrl = url;
      },
    });
  });
  await page.goto('/poem/bezam?lang=ce');
  await page.getByRole('main').getByRole('button', { name: 'Français', exact: true }).click();
  await expect(page).toHaveURL(/[?]lang=fr/);
  await page.getByRole('button', { name: 'Partager', exact: true }).click();
  expect(await page.evaluate(() => window.sharedUrl)).toBe(page.url());
  await page.goBack();
  await expect(page).toHaveURL(/[?]lang=ce/);
  await page.goForward();
  await expect(page).toHaveURL(/[?]lang=fr/);
  await page.reload();
  await expect(
    page.getByRole('main').getByRole('button', { name: 'Français', exact: true })
  ).toHaveClass(/active/);
});

test('static text stays visible without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto('/poem/bezam/');
    await expect(page.locator('#static-content article section[lang="ce"]')).toBeVisible();
  } finally {
    await context.close();
  }
});

test('static text survives a failed application module', async ({ page }) => {
  await page.route(/\/assets\/index-.*\.js$/, (route) => route.abort());
  await page.goto('/poem/bezam/');
  await expect(page.locator('#static-content article section[lang="ce"]')).toBeVisible();
});

test('reading can recover after a failed collection download', async ({ page }) => {
  const poems = /\/assets\/poems-.*\.js$/;
  await page.route(poems, (route) => route.abort());
  await page.goto('/poem/bezam/');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.locator('#static-content article section[lang="ce"]')).toBeVisible();
  await page.unroute(poems);
  await page.getByRole('button', { name: 'Réessayer' }).click();
  await expect(page.locator('.poem-detail__text-content')).toBeVisible();
  await expect(page.locator('#static-content')).toHaveCount(0);
});

test('requests only the collection needed by the reader', async ({ page }) => {
  const requested = [];
  page.on('request', (request) => {
    const match = /\/assets\/(poems|songs|prose)-.*\.js$/.exec(request.url());
    if (match) requested.push(match[1]);
  });
  await page.goto('/');
  await expect(page.locator('.poem-card').first()).toBeVisible();
  expect(requested).toEqual([]);

  const songLinks = page.locator('.poem-card__link[href^="/song/"]');
  await page.goto('/category/song?lang=all');
  await songLinks.first().click();
  await expect(page.locator('.poem-detail__text-content')).toBeVisible();
  expect(requested).toEqual(['songs']);
  await page.goBack();
  await songLinks.nth(1).click();
  await expect(page.locator('.poem-detail__text-content')).toBeVisible();
  expect(requested).toEqual(['songs']);
});

test('corrects the genre in a work link while preserving its language', async ({ page }) => {
  await page.goto('/song/bezam?lang=fr#lecture');
  await expect(page).toHaveURL(/\/poem\/bezam\?lang=fr#lecture$/);
  await expect(page.locator('.poem-detail__text-content')).toBeVisible();
});

test('uses the language of each text in parallel and below modes', async ({ page }) => {
  await page.goto('/poem/bezam?lang=ce');
  await page.getByRole('button', { name: /Lecture côte à côte/ }).click();
  await page.getByRole('combobox').selectOption('ru');
  await expect(page.locator('.poem-detail__parallel-col p[lang="ce"]').first()).toBeVisible();
  await expect(page.locator('.poem-detail__parallel-col p[lang="ru"]').first()).toBeVisible();
  await page.locator('.poem-detail__translation-controls button').nth(1).click();
  await expect(page.locator('.poem-detail__translation p[lang="ru"]').first()).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.header')).toBeHidden();
  await expect(page.locator('.poem-detail__text-content')).toBeVisible();
});

test('offers a readable alternative when the requested translation is absent', async ({ page }) => {
  await page.goto('/poem/ahmatukaev-proshchenie?lang=fr');
  await expect(page.locator('.poem-detail__fallback-notice')).toBeVisible();
  await page.getByRole('main').getByRole('button', { name: 'Russe', exact: true }).click();
  await expect(page).toHaveURL(/lang=ru/);
  await expect(page.locator('.poem-detail__text-content p[lang="ru"]').first()).toBeVisible();
});

test('keeps working if preference storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Storage blocked');
      },
    });
  });
  await page.goto('/poem/bezam?lang=fr');
  await expect(page.locator('.poem-detail__text-content p[lang="fr"]').first()).toBeVisible();
});

for (const [genre, file] of Object.entries(WORK_FILES)) {
  test(`renders the original ${genre} and preserves its paragraphs`, async ({ page }) => {
    const works = JSON.parse(readFileSync(new URL('../src/data/' + file, import.meta.url), 'utf8'));
    const work = works.find((entry) => entry.text.ce?.includes('\n\n'));
    await page.goto(`/${genre}/${work.id}/?lang=ce`);
    const blocks = page.locator('.poem-detail__text-content p[lang="ce"]');
    const original = work.text.ce.split(/\n{2,}/);
    await expect(blocks).toHaveCount(original.length);
    expect(await blocks.allTextContents()).toEqual(original);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('#static-content')).toHaveCount(0);
  });
}

test('a failed prose download leaves poems readable without a reload', async ({ page }) => {
  await page.route(/\/assets\/prose-.*\.js$/, (route) => route.abort());
  await page.goto('/category/prose?lang=all');
  await page.locator('.poem-card__link').first().click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('alert').getByRole('link').click();
  await page.locator('.search-bar__type-btn').nth(1).click();
  await page.locator('.poem-card__link[href^="/poem/"]').first().click();
  await expect(page.locator('.poem-detail__text-content')).toBeVisible();
  await expect(page.getByRole('alert')).toHaveCount(0);
});
