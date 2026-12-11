import { test, expect } from '@playwright/test';

test.use({
  launchOptions: {
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  },
  permissions: ['camera', 'microphone'],
});

test('two tabs can match for video', async ({ browser }) => {
  test.skip(!process.env.E2E, 'Set E2E=1 with redis+server+web running');
  test.setTimeout(60000);
  const a = await browser.newContext({ permissions: ['camera', 'microphone'] });
  const b = await browser.newContext({ permissions: ['camera', 'microphone'] });
  const pageA = await a.newPage();
  const pageB = await b.newPage();
  await pageA.goto('/');
  await pageA.getByRole('link', { name: 'Start video chat' }).click();
  await expect(pageA.getByRole('button', { name: 'Start video chat' })).toBeVisible({ timeout: 15000 });

  await pageB.goto('/');
  await pageB.getByRole('link', { name: 'Start video chat' }).click();
  await expect(pageB.getByRole('button', { name: 'Start video chat' })).toBeVisible({ timeout: 15000 });

  await pageA.getByRole('button', { name: 'Start video chat' }).click();
  await pageB.getByRole('button', { name: 'Start video chat' }).click();
  await expect(pageA.getByRole('button', { name: 'Report this person' })).toBeVisible({ timeout: 20000 });
  await expect(pageB.getByRole('button', { name: 'Report this person' })).toBeVisible({ timeout: 20000 });
  await a.close();
  await b.close();
});

test('self view stays on screen when dragged', async ({ browser }) => {
  test.skip(!process.env.E2E, 'Set E2E=1 with redis+server+web running');
  test.setTimeout(60000);
  const opts = { viewport: { width: 390, height: 844 }, permissions: ['camera', 'microphone'] };
  const a = await browser.newContext(opts);
  const b = await browser.newContext(opts);
  const A = await a.newPage();
  const B = await b.newPage();
  for (const P of [A, B]) {
    await P.goto('/video');
    await P.getByRole('button', { name: 'Allow camera' }).click();
  }
  await A.getByRole('button', { name: 'Start video chat' }).click();
  await B.getByRole('button', { name: 'Start video chat' }).click();
  await expect(A.getByRole('button', { name: 'Report this person' })).toBeVisible({ timeout: 20000 });
  const pip = A.locator('div.cursor-move');
  for (const [x, y] of [[-600, -600], [2000, 2000]]) {
    const box = (await pip.boundingBox())!;
    await A.mouse.move(box.x + 20, box.y + 20);
    await A.mouse.down();
    await A.mouse.move(x, y, { steps: 8 });
    await A.mouse.up();
    const after = (await pip.boundingBox())!;
    expect(after.x).toBeGreaterThanOrEqual(0);
    expect(after.y).toBeGreaterThanOrEqual(0);
    expect(after.x + after.width).toBeLessThanOrEqual(390);
    expect(after.y + after.height).toBeLessThanOrEqual(844);
  }
  await a.close();
  await b.close();
});
