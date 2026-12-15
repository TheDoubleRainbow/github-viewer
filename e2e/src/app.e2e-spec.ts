import { expect, test } from '@playwright/test';

test('shows users returned by GitHub without browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route(/^https:\/\/api\.github\.com\/users\?since=\d+$/, route =>
    route.fulfill({ headers: { 'Access-Control-Allow-Origin': '*' }, json: [{ id: 1, login: 'fixture-user', avatar_url: '' }] }),
  );
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const response = page.waitForResponse(item => item.url().startsWith('https://api.github.com/users?'));
  await page.goto('/');
  expect((await response).ok()).toBe(true);
  expect(errors).toEqual([]);
  await expect(page.getByText('fixture-user')).toBeVisible();
  expect(errors).toEqual([]);
});
