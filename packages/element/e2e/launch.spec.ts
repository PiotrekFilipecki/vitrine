import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.use({ timezoneId: 'America/Los_Angeles' });

test('local calendar crosses DST, rejects a past date and stops at release', async ({ page }) => {
  // UTC is already March 14. Local day is March 13, before the 2027 spring clock change.
  await page.clock.setFixedTime(new Date('2027-03-14T06:00:00Z'));
  await page.goto('/');
  const input = page.getByLabel('Release date', { exact: true });
  await expect(input).toHaveValue('2027-03-18');
  await input.fill('2027-03-12');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await input.fill('2027-03-15');
  await expect(page.locator('#remaining')).toHaveText('2 days left');
  await expect(page.locator('time')).toHaveAttribute('datetime', '2027-03-13');
  await page.getByRole('slider').press('ArrowRight');
  await expect(page.locator('#remaining')).toHaveText('1 day left');
  await page.getByRole('slider').press('End');
  await expect(page.locator('#remaining')).toHaveText('Release day');
  await expect(page.locator('time')).toHaveAttribute('datetime', '2027-03-15');
  await expect(page.locator('#image vitrine-shader').first()).toHaveCSS('opacity', '0');
  await input.fill('2028-03-01');
  await expect(page.locator('#remaining')).toHaveText('30 days left');
  await page.getByRole('slider').press('End');
  await page.getByRole('slider').press('ArrowLeft');
  await expect(page.locator('time')).toHaveAttribute('datetime', '2028-02-29');
  await input.fill('2027-03-13');
  await expect(page.locator('#remaining')).toHaveText('Release day');
});

test('pick, compare and restore a private photo without sending requests', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('#image vitrine-shader[data-vitrine-state=baked]')).toHaveCount(3, {
    timeout: 20000,
  });
  const urls: string[] = [];
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) urls.push(req.url());
  });
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Choose photo' }).click();
  await (await chooser).setFiles('examples/fixtures/products/w640/02-perfume.webp');
  const img = page.locator('#image .custom > img');
  await expect(img).toHaveAttribute('src', /^blob:/);
  await expect(page.locator('#image .custom vitrine-shader[data-vitrine-state=baked]')).toHaveCount(3, {
    timeout: 20000,
  });
  await expect(page.locator('#image vitrine-shader').first()).toHaveCSS('opacity', '1');
  await page.locator('#compare').click();
  await expect(page.locator('#image vitrine-shader').first()).toHaveCSS('opacity', '0');
  await page.locator('#compare').click();
  await expect(page.locator('#image vitrine-shader').first()).toHaveCSS('opacity', '1');
  await page
    .locator('#file')
    .setInputFiles({ name: 'invalid.png', mimeType: 'image/png', buffer: Buffer.from('bad') });
  await expect(page.getByRole('status')).toContainText('Couldn’t open');
  await expect(img).toBeVisible();
  expect(urls).toEqual([]);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
  await page.locator('#reset').click();
  await expect(page.locator('#choose')).toBeFocused();
  await expect(page.locator('#image .wish-photo > img')).toHaveAttribute('src', /03-sneaker/);
  expect(errors).toEqual([]);
});

test('drop a wide image, scrub without WebGL, pause playback and respect reduced motion', async ({
  page,
}) => {
  await page.route('**/packages/element/dist/index.js', (r) => r.abort());
  await page.goto('/');
  await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 400;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve));
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File([blob!], 'panorama.png', { type: 'image/png' }));
    document.dispatchEvent(new DragEvent('drop', { dataTransfer }));
  });
  const image = page.locator('#image .custom');
  await expect(image).toBeVisible();
  const bounds = await image.boundingBox();
  expect(bounds!.width / bounds!.height).toBeCloseTo(2, 1);
  await page.locator('#start').click();
  await expect(page.locator('#image vitrine-shader').last().locator('img')).toHaveCSS('filter', 'blur(18px)');
  await page.locator('#play').click();
  await expect(page.locator('#play')).toHaveAccessibleName('Pause reveal');
  await page.locator('#play').click();
  await expect(page.locator('#play')).toHaveAccessibleName('Play reveal');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#play').click();
  await expect(page.locator('#remaining')).toHaveText('Release day');
  await page.reload();
  await expect(page.locator('#image .wish-photo > img')).toHaveAttribute('src', /03-sneaker/);
});

test('keyboard, accessible landmarks and no horizontal overflow', async ({ page, browserName }) => {
  // macOS WebKit defaults to fields only. Option+Tab includes links and buttons.
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.goto('/');
  await page.keyboard.press(tab);
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press(tab);
  await expect(page.locator('#choose')).toBeFocused();
  // Smallest supported reflow width, phone, tablet breakpoint, laptop and desktop.
  for (const width of [320, 390, 768, 821, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    if ([320, 390, 1440].includes(width)) {
      const audit = await new AxeBuilder({ page }).analyze();
      expect(audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
    }
  }
});
