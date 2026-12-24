import { expect, test } from '@playwright/test';

import { PASSWORD, signOut, signUp, uniqueEmail } from './helpers';

/**
 * `?next=` sends people back to where they were after signing in. It must never
 * send them to another site: landing on a look-alike page straight after typing
 * a password is the classic setup for phishing.
 *
 * Browsers read `\` as `/` and drop tabs inside a URL, so each of these is
 * really `//evil.invalid/landing`. `.invalid` is reserved and never resolves.
 */
const DISGUISED = ['/%5Cevil.invalid/landing', '/%09/evil.invalid/landing'];

for (const next of DISGUISED) {
  test(`signing in with next=${next} stays on this site`, async ({ page, baseURL }) => {
    const email = uniqueEmail('redirect');
    await signUp(page, 'Redirect Tester', email);
    await signOut(page);

    await page.goto(`/sign-in?next=${next}`);
    await page.getByLabel('Email address').fill(email);
    await page.getByLabel('Password').fill(PASSWORD);

    const elsewhere: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).origin !== baseURL) elsewhere.push(request.url());
    });
    await page.getByRole('button', { name: 'Sign in' }).click();

    await page.waitForURL('**/dashboard', { timeout: 10_000 });
    expect(elsewhere).toEqual([]);
  });
}

test('the auth library\'s own sign-in and sign-up endpoints are switched off', async ({
  request,
  baseURL,
}) => {
  // The forms go through server actions, which apply the per-account limit.
  // Leaving these open would let a script guess passwords without meeting it.
  for (const path of ['/api/auth/sign-in/email', '/api/auth/sign-up/email']) {
    const response = await request.post(path, {
      headers: { origin: baseURL! },
      data: { email: 'nobody@example.test', password: PASSWORD, name: 'Nobody' },
    });
    expect(response.status(), path).toBe(404);
  }
});
