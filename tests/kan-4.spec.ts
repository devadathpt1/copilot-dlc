import 'dotenv/config';
import { test, expect } from '@playwright/test';
import { JobServeLoginPage } from '../pages/JobServeLoginPage';

test.describe('KAN-4 Test scenarios', () => {
  test('KAN-4 AC-01 AC-02 login page exposes email and password controls', async ({ page }) => {
    const login = new JobServeLoginPage(page);

    await login.open();

    await expect(page).toHaveTitle('Job Seeker Sign In');
    await expect(login.email).toBeVisible();
    await expect(login.password).toBeVisible();
    await expect(login.signIn).toBeEnabled();
  });

  test('KAN-4 AC-03 enter credentials and submit sign in', async ({ page }) => {
    test.skip(
      !process.env.TEST_USERNAME || !process.env.TEST_PASSWORD,
      'Blocked: synthetic TEST_USERNAME and TEST_PASSWORD are not configured',
    );

    const login = new JobServeLoginPage(page);

    await login.open();
    await login.signInWith(
      process.env.TEST_USERNAME as string,
      process.env.TEST_PASSWORD as string,
    );

    await expect(login.signIn).toBeHidden();
  });

  test('KAN-4 AC-04 successful login removes the login form', async ({ page }) => {
    test.skip(
      !process.env.TEST_USERNAME || !process.env.TEST_PASSWORD,
      'Blocked: synthetic TEST_USERNAME and TEST_PASSWORD are not configured',
    );

    const login = new JobServeLoginPage(page);

    await login.open();
    await login.signInWith(
      process.env.TEST_USERNAME as string,
      process.env.TEST_PASSWORD as string,
    );

    await expect(login.email).toBeHidden();
    await expect(login.password).toBeHidden();
  });
});
