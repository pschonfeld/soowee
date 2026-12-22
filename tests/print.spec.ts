import { expect, test } from '@playwright/test';

/*
 * Printing a recipe (Print in src/styles/recipe.css and global.css): the menu's Print opens the browser's print
 * dialog, the page prints black on white without photo or controls in either theme, and every recipe fits on
 * at most three A4 pages (most on one or two; the longest, with many sections and notes, need three). PDFs of every recipe are written to screenshots/print/ for review.
 */

const SLUGS = [
  'lasagna',
  'fish-and-chips',
  'tiramisu',
  'marry-me-chicken-pasta',
  'bolognese-sauce',
  'crepes',
  'vinna-klobasa',
  'kakaovy-tvarohovy-krem',
  'mrkvovy-dort',
  'cokoladova-granola',
  'bir-base-gravy',
  'butter-chicken',
  'vinna-klobasa-s-hovezim',
  'jatrove-knedlicky-na-masle',
];
const MAX_PAGES = 3;

test('More → Print closes the menu and opens the print dialog', async ({ page }) => {
  await page.goto('/en/lasagna/');
  await page.evaluate(() => {
    window.print = () => void ((window as unknown as { printed: number }).printed = 1);
  });
  const menu = page.locator('#recipe-menu');
  const open = () => menu.evaluate((el) => el.matches(':popover-open'));
  expect(await open()).toBe(false);
  await page.getByRole('button', { name: 'More options' }).click();
  expect(await open()).toBe(true);
  await page.getByRole('button', { name: 'Print' }).click();
  expect(await open()).toBe(false);
  expect(await page.evaluate(() => (window as unknown as { printed?: number }).printed)).toBe(1);
});

test('the menu is in Czech on the Czech page', async ({ page }) => {
  await page.goto('/lasagna/');
  await page.getByRole('button', { name: 'Další možnosti' }).click();
  await expect(page.getByRole('button', { name: 'Tisk' })).toBeVisible();
});

for (const scheme of ['light', 'dark'] as const) {
  test(`prints black on white with no photo or controls (${scheme} theme)`, async ({ page }) => {
    await page.emulateMedia({ media: 'print', colorScheme: scheme });
    await page.goto('/en/lasagna/');
    const look = await page.evaluate(() => {
      const css = (s: string) => getComputedStyle(document.querySelector(s)!);
      const visible = (s: string) => [...document.querySelectorAll<HTMLElement>(s)].filter((el) => el.checkVisibility());
      return {
        body: css('body').backgroundColor,
        title: css('h1').color,
        step: css('.directions__steps p').color,
        photos: visible('.hero__media, .hero__backdrop, .story').length,
        controls: visible('button, a.btn, .segmented, .footer').length,
        tipLabel: visible('.tip .sr-only').length > 0,
      };
    });
    expect(look.body).toMatch(/^rgba?\(255, 255, 255|^rgba\(0, 0, 0, 0\)/);
    expect(look.title).toBe('rgb(0, 0, 0)');
    expect(look.step).toBe('rgb(0, 0, 0)');
    expect(look.photos).toBe(0);
    expect(look.controls).toBe(0);
    expect(look.tipLabel).toBe(true);
  });
}

test('on paper each part of the method hangs its title from its first line, which never splits', async ({ page }) => {
  await page.goto('/fish-and-chips/');
  await page.emulateMedia({ media: 'print' });
  const parts = await page.locator('.directions__section').evaluateAll((sections) =>
    sections.map((section) => {
      const hung = [...section.querySelectorAll<HTMLElement>('[data-print-title]')];
      return {
        title: section.querySelector('h3')!.textContent!.trim(),
        printed: hung.map((el) => el.dataset.printTitle),
        first: section.querySelector('.heat, .directions__steps > li') === hung[0],
        breakInside: hung.map((el) => getComputedStyle(el).breakInside),
      };
    }),
  );
  expect(parts.length).toBeGreaterThan(1);
  for (const part of parts) {
    expect(part.printed).toEqual([part.title]);
    expect(part.first).toBe(true);
    expect(part.breakInside).toEqual(['avoid']);
  }
  // The steps are numbered in one run: only the list of parts starts the counter.
  const reset = (selector: string) =>
    page.locator(selector).evaluateAll((els) => [...new Set(els.map((el) => getComputedStyle(el).counterReset))]);
  expect(await reset('.directions__sections')).toEqual(['step 0']);
  expect(await reset('.directions__steps')).toEqual(['none']);
});

test('a number and its unit stay on one line in the notes', async ({ page }) => {
  await page.goto('/marry-me-chicken-pasta/');
  await expect(page.locator('.prose')).toContainText('74');
  expect(await page.locator('.prose').evaluate((el) => el.textContent)).toContain('74\u00a0°C');
});

test('every printed page is named and numbered at the foot', async ({ page }) => {
  await page.goto('/fish-and-chips/');
  const styles = await page.locator('head style').evaluateAll((els) => els.map((el) => el.textContent));
  const foot = styles.find((css) => css?.includes('@bottom-right{content'));
  expect(foot).toContain('content:"Fish & Chips · " counter(page) " / " counter(pages)');
});

test.describe('pages per recipe', () => {
  // page.pdf() is Chromium only; one desktop project is enough, the layout does not depend on the window.
  test.skip(({ browserName, isMobile }) => browserName !== 'chromium' || isMobile, 'PDF needs desktop Chromium');

  for (const slug of SLUGS) {
    for (const lang of ['', '/en'] as const) {
      test(`${lang || '/cs'}/${slug} fits on ${MAX_PAGES} A4 pages`, async ({ page }, testInfo) => {
        await page.goto(`${lang}/${slug}/`);
        const pdf = await page.pdf({
          format: 'A4',
          preferCSSPageSize: true,
          path: `screenshots/print/${slug}${lang ? '-en' : ''}.pdf`,
        });
        const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)!.length;
        testInfo.annotations.push({ type: 'pages', description: String(pages) });
        console.log(`print ${lang || '/cs'}/${slug}: ${pages} page(s)`);
        expect(pages).toBeLessThanOrEqual(MAX_PAGES);
      });
    }
  }
});

test('printing from cook mode prints the recipe', async ({ page }) => {
  await page.goto('/en/lasagna/');
  await page.getByRole('button', { name: 'Cook', exact: true }).click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('main')).toBeVisible();
  await expect(page.locator('.directions__steps').first()).toBeVisible();
  await expect(page.locator('#cook')).toBeHidden();
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundImage)).toBe('none');
});

test('the menu item shows a visible focus ring in the light theme', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Safari only tabs to buttons with "Full Keyboard Access" enabled');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/en/lasagna/');
  await page.getByRole('button', { name: 'More options' }).focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  const item = page.getByRole('button', { name: 'Print' });
  await expect(item).toBeFocused();
  expect(await item.evaluate((el) => getComputedStyle(el).outlineColor)).not.toBe('rgb(255, 255, 255)');
});

test('print screenshots for visual review', async ({ page, isMobile }, testInfo) => {
  // WebKit cannot write a PDF, so Safari's print layout is reviewed from a screenshot at A4 width (794px at 96dpi).
  test.skip(isMobile, 'desktop engines only');
  await page.setViewportSize({ width: 794, height: 1123 });
  await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
  for (const slug of ['lasagna', 'crepes']) {
    await page.goto(`/${slug}/`);
    await page.screenshot({ path: `screenshots/${testInfo.project.name}/${slug}-print.png`, fullPage: true });
  }
});
