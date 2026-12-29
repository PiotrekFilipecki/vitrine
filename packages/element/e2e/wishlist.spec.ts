import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Cross New Year before the 10:00 UTC launch to catch countdown and rolling-date errors.
const savedAt = new Date('2026-12-29T08:00:00Z');
const weekLater = new Date('2027-01-05T08:00:00Z');
const release = new Date('2027-01-07T10:00:00Z');

for (const [site, home] of [
  ['static', '/examples/static/'],
  ['Next', 'http://localhost:4175/'],
] as const) {
  test.describe(site + ' wishlist', () => {
    test('save, scrub, return after a week, launch and remove', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.clock.setFixedTime(savedAt);
      await page.goto(home);
      const dialog = page.getByRole('dialog');
      const open = page.locator('[data-wishlist]');
      const save = page.locator('.preorder [data-save]');
      const slider = dialog.getByRole('slider');
      const note = dialog.locator('.card__note');
      const frost = dialog.locator('[preset="preorder-7"]');
      await expect(save).toBeEnabled();
      await save.focus();
      await save.press('Enter');
      await expect(dialog).toBeVisible();
      await expect(note).toHaveText('Ships 7 Jan · 9 days left');
      await expect(frost).toHaveCSS('opacity', '1');
      await slider.press('End');
      await expect(note).toHaveText('Available now');
      await expect(frost).toHaveCSS('opacity', '0');
      await slider.press('Home');
      await expect(note).toHaveText('Ships 7 Jan · 30 days left');
      await page.keyboard.press('Escape');
      await expect(save).toBeFocused();
      await page.waitForLoadState('networkidle');
      await page.clock.setFixedTime(weekLater);
      await page.reload();
      await expect(open).toHaveText('Wishlist (1)');
      await expect(page.locator('[data-release-date]')).toHaveText(/7 Jan/);
      await open.click();
      await expect(dialog).toHaveAttribute('data-playing', 'return');
      await expect(note).toHaveText('Ships 7 Jan · 2 days left');
      await expect(dialog).not.toHaveAttribute('data-playing', 'return');
      const opacity = Number(await frost.evaluate((el) => getComputedStyle(el).opacity));
      expect(opacity).toBeGreaterThan(0);
      expect(opacity).toBeLessThan(1);
      await dialog.getByText('Close').click();
      await open.click();
      await expect(dialog).not.toHaveAttribute('data-playing', 'return');
      await dialog.locator('a').click();
      await expect(page.locator('.pdp [data-save]')).toHaveText('Remove from wishlist');
      await expect(page.locator('[data-release-label]')).toHaveText(/7 Jan/);
      // Let the PDP finish Next Link prefetches before simulating a later visit. An immediate
      // reload cancels the RSC fetch in WebKit, which reports the cancellation as a page error.
      await page.waitForLoadState('networkidle');
      await page.clock.setFixedTime(release);
      await page.reload();
      await expect(page.locator('[data-preorder-buy]')).toContainText('Add to cart');
      await open.click();
      await expect(note).toHaveText('Available now');
      await expect(dialog.locator('[preset="preorder-1"]')).toHaveCSS('opacity', '0');
      await dialog.getByRole('button', { name: 'Remove Court sneaker' }).click();
      await expect(dialog.getByRole('status')).toContainText('empty');
      await page.keyboard.press('Escape');
      await expect(open).toHaveText('Wishlist (0)');
      expect(errors).toEqual([]);
    });

    test('sample timeline, keyboard, reduced motion and a real second product', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.clock.setFixedTime(savedAt);
      await page.goto(home);
      const dialog = page.getByRole('dialog');
      await page.locator('[data-wishlist]').click();
      await expect(dialog.getByRole('listitem')).toHaveCount(3);
      await dialog.getByText('Return in a week').click();
      await expect(dialog).not.toHaveAttribute('data-playing', 'preview');
      await expect(dialog.locator('.card__note')).toHaveText([
        'Ships 7 Jan · 2 days left',
        'Available now',
        'Ships 14 Jan · 9 days left',
      ]);
      await dialog.getByRole('slider').press('ArrowLeft');
      await expect(dialog.getByRole('slider')).toHaveValue('6');
      await dialog.getByText('Last release').click();
      await expect(dialog.locator('.card__note')).toHaveText(Array(3).fill('Available now'));
      await dialog.getByText('Today', { exact: true }).click();
      await expect(dialog.getByRole('slider')).toHaveValue('0');
      await page.keyboard.press('Escape');
      await page.locator('[data-save="mug"]').click();
      await expect(dialog.getByRole('slider')).toBeHidden();
      await dialog.getByText('Try three releases').click();
      await dialog.getByText('My wishlist (1)').click();
      await expect(dialog.locator('b')).toHaveText('Mug');
      await page.keyboard.press('Escape');
      await page.locator('.preorder [data-save]').click();
      await expect(dialog.locator('b')).toHaveText(['Mug', 'Court sneaker']);
      await page.waitForLoadState('networkidle');
      await page.clock.setFixedTime(weekLater);
      await page.reload();
      await page.locator('[data-wishlist]').click();
      await expect(dialog).not.toHaveAttribute('data-playing', 'return');
      await expect(dialog.locator('.card__note')).toHaveText(['Available now', 'Ships 7 Jan · 2 days left']);
    });
  });
}

test('static wishlist glass bakes, slider interrupts playback, axe and no overflow', async ({ page }) => {
  await page.goto('/examples/static/');
  const dialog = page.getByRole('dialog');
  await page.locator('[data-wishlist]').click();
  // Three date anchors per product, using the existing Q1 bake budget.
  await expect(dialog.locator('[data-vitrine-state=baked]')).toHaveCount(9, { timeout: 60_000 });
  await dialog.getByText('Return in a week').click();
  await expect(dialog).toHaveAttribute('data-playing', 'preview');
  await dialog.getByRole('slider').press('Home');
  await expect(dialog).not.toHaveAttribute('data-playing', 'preview');
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations.map((v) => v.id)).toEqual([]);
  }
});

test('two tabs sync without saving preview dates or losing items', async ({ page, context }) => {
  const other = await context.newPage();
  await page.goto('/examples/static/');
  await other.goto('/examples/static/products/mug.html');
  await page.locator('.preorder [data-save]').click();
  await expect(other.locator('[data-wishlist]')).toHaveText('Wishlist (1)');
  await other.locator('[data-save]').click();
  await expect(page.locator('dialog li')).toHaveCount(2);
  await page.getByRole('slider').press('End');
  await expect(other.locator('dialog .card__note').first()).toContainText('Ships');
  await other.getByRole('button', { name: 'Remove Mug' }).click();
  await expect(page.locator('dialog li')).toHaveCount(1);
  await expect(page.locator('dialog b')).toHaveText('Court sneaker');
});

test('blocked storage keeps page controls usable and explains the limitation', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Denied', 'SecurityError');
      },
    })
  );
  await page.goto('/examples/static/');
  await page.locator('[data-save="mug"]').click();
  await expect(page.getByRole('status')).toContainText('this page only');
  await page.keyboard.press('Escape');
  await page.locator('[data-wishlist]').click();
  await expect(page.locator('dialog b')).toHaveText('Mug');
});

test('Next client navigation keeps the product and wishlist in sync', async ({ page }) => {
  await page.goto('http://localhost:4175/');
  await page.locator('.preorder [data-save]').click();
  await page.keyboard.press('Escape');
  await page.locator('.preorder__card').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.pdp [data-save]')).toHaveText('Remove from wishlist');
  await page.locator('.pdp [data-save]').click();
  await expect(page.locator('[data-wishlist]')).toHaveText('Wishlist (0)');
});
