import { test, expect } from '@playwright/test';

test('Next moves both people on, and they can rematch', async ({ browser }) => {
  test.skip(!process.env.E2E, 'Set E2E=1 with redis+server+web running');
  test.setTimeout(45000);
  const a = await browser.newContext();
  const b = await browser.newContext();
  const pageA = await a.newPage();
  const pageB = await b.newPage();
  await pageA.goto('/chat');
  await pageB.goto('/chat');
  await expect(pageA.getByText('Online', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(pageA.getByPlaceholder('Message', { exact: true })).toBeEnabled({ timeout: 15000 });
  // Pressed right after matching: the client waits out the server's search cooldown itself.
  await pageA.getByRole('button', { name: 'Next' }).click();
  await expect(pageA.getByRole('heading', { name: 'Finding someone…' })).toBeVisible({ timeout: 10000 });
  await expect(pageB.getByRole('heading', { name: 'Stranger left the chat' })).toBeVisible({ timeout: 10000 });
  await pageB.getByRole('button', { name: 'Find someone new' }).click();
  await expect(pageA.getByText('Online', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(pageB.getByText('Online', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(pageA.getByText(/Wait before searching/)).toHaveCount(0);
  await a.close();
  await b.close();
});

test('searching can be canceled', async ({ browser }) => {
  test.skip(!process.env.E2E, 'Set E2E=1 with redis+server+web running');
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto('/');
  await page.getByRole('link', { name: 'Start text chat' }).click();
  await expect(page.getByRole('heading', { name: 'Finding someone…' })).toBeVisible({ timeout: 10000 });
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByRole('button', { name: 'Find someone' })).toBeVisible({ timeout: 10000 });
  await ctx.close();
});

test('report sheet reports and moves on', async ({ browser }) => {
  test.skip(!process.env.E2E, 'Set E2E=1 with redis+server+web running');
  test.setTimeout(45000);
  const a = await browser.newContext();
  const b = await browser.newContext();
  const pageA = await a.newPage();
  const pageB = await b.newPage();
  await pageA.goto('/chat');
  await pageB.goto('/chat');
  await expect(pageA.getByText('Online', { exact: true })).toBeVisible({ timeout: 15000 });
  await pageA.getByRole('button', { name: 'Report this person' }).click();
  const sheet = pageA.getByRole('dialog', { name: 'Report this person' });
  await expect(sheet.getByRole('button', { name: 'Report and find someone new' })).toBeDisabled();
  await sheet.getByLabel('Spam or ads').check();
  await sheet.getByRole('button', { name: 'Report and find someone new' }).click();
  await expect(sheet).toHaveCount(0);
  await expect(pageA.getByRole('heading', { name: 'Finding someone…' })).toBeVisible({ timeout: 10000 });
  await expect(pageB.getByRole('heading', { name: 'Stranger left the chat' })).toBeVisible({ timeout: 10000 });
  await a.close();
  await b.close();
});
