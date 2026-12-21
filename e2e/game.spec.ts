import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('keeps an unfinished game after a reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('combobox', { name: 'Cards' }).selectOption('12');
  await page.getByRole('button', { name: /^Card 1:/ }).click();
  const name = await page.getByRole('button', { name: /^Card 1:/ }).getAttribute('aria-label');
  expect(name).not.toContain('face down');

  await page.reload();
  await expect(page.getByRole('button', { name: name ?? '' })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Card \d+:/ })).toHaveCount(12);
});

test('can be played with the arrow keys', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^Card 1:/ }).focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('button', { name: /^Card 6:/ })).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: /^Card 6:/ })).not.toHaveAccessibleName(
    /face down/,
  );
});

test('has no detectable accessibility issues', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^Card 1:/ }).click();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
