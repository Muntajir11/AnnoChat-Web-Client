import { test, expect } from '@playwright/test';

test('matched pair sees "Stranger left" after the other tab leaves', async ({ browser }) => {
  test.skip(!process.env.E2E, 'Set E2E=1 with redis+server+web running');
  const a = await browser.newContext();
  const b = await browser.newContext();
  const pageA = await a.newPage();
  const pageB = await b.newPage();
  await pageA.goto('/');
  await pageB.goto('/');
  await pageA.getByRole('link', { name: 'Start text chat' }).click();
  await pageB.getByRole('link', { name: 'Start text chat' }).click();
  await expect(pageA.getByText('Online', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(pageA.getByPlaceholder('Message', { exact: true })).toBeEnabled({ timeout: 15000 });
  await pageA.getByPlaceholder('Message', { exact: true }).fill('ping-now');
  await pageA.getByRole('button', { name: 'Send message' }).click();
  await expect(pageB.getByText('ping-now', { exact: true })).toBeVisible({ timeout: 10000 });
  await pageA.getByRole('button', { name: 'Leave chat' }).click();
  await expect(pageA).toHaveURL(/\/$/);
  await expect(pageB.getByRole('heading', { name: 'Stranger left the chat' })).toBeVisible({ timeout: 10000 });
  await expect(pageB.getByText('ping-now', { exact: true })).toBeVisible();
  await pageB.getByRole('button', { name: 'Back to home' }).click();
  await expect(pageB).toHaveURL(/\/$/);
  await a.close();
  await b.close();
});
