import 'dotenv/config';
import { test, expect } from '@playwright/test';
import { JobServeSearchPage } from '../pages/JobServeSearchPage';
import { JobServeLoginPage } from '../pages/JobServeLoginPage';

test.describe('KAN-5 Test scenarios', () => {
  test('KAN-5 AC-01 AC-02 Quick Search exposes keyword and location controls', async ({ page }) => {
    const search = new JobServeSearchPage(page);

    await search.open();

    await expect(search.quickSearch).toBeVisible();
    await expect(search.keywords).toBeVisible();
    await expect(search.locations).toBeVisible();
    await expect(search.search).toBeEnabled();
  });

  test('KAN-5 AC-03 AC-04 AC-05 search for Snowflake Developer in London and Edinburgh', async ({ page }) => {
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

    const search = new JobServeSearchPage(page);
    await search.open();
    await search.searchJobs('SnowFlake Developer', 'London , Edinburgh');
    await expect(search.jobsFound).toBeVisible();
  });
});
