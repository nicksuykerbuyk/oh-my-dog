import { test, expect } from '@playwright/test';

test('prijslijst: zoeken, typfouten, geen resultaat en volledige lijst', async ({ page }) => {
  await page.goto('/');
  const rijen = page.locator('[data-lijst] li:visible');
  const veld = page.getByLabel('Welk ras is je hond?');
  await expect(rijen).toHaveCount(8);

  await veld.fill('terrier yorkshire klein lang');
  await expect(rijen).toHaveCount(1);
  await expect(rijen).toContainText('€ 50');
  await expect(rijen).toContainText('€ 70');

  await veld.fill('poedel');
  await expect(rijen).toHaveCount(3);

  await veld.fill('chiuaua');
  await expect(rijen).toHaveCount(1);
  await expect(rijen).toContainText('Chihuahua');
  await expect(page.locator('[data-status]')).toHaveText('Bedoel je misschien:');

  await veld.fill('xxxxxx');
  await expect(rijen).toHaveCount(0);
  await expect(page.locator('[data-leeg]')).toBeVisible();

  await veld.fill('');
  await page.getByRole('button', { name: /toon alle/i }).click();
  expect(await rijen.count()).toBeGreaterThan(100);
});
