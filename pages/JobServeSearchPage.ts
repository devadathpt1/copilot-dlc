import type { Locator, Page } from '@playwright/test';

export class JobServeSearchPage {
  constructor(private readonly page: Page) {}

  get quickSearch(): Locator {
    return this.page.getByText('Quick Search', { exact: true });
  }

  get keywords(): Locator {
    return this.page.getByRole('textbox', { name: 'Keywords', exact: true });
  }

  get locations(): Locator {
    return this.page.getByRole('textbox', { name: 'Location(s)', exact: true });
  }

  get search(): Locator {
    return this.page.getByRole('button', { name: 'Search', exact: true });
  }

  get jobsFound(): Locator {
    return this.page.getByTitle(/SnowFlake Developer/).first();
  }

  async open(): Promise<void> {
    const appUrl = new URL(process.env.APP_BASE_URL as string);
    await this.page.goto(new URL('/gb/en/Job-Search/', appUrl.origin).toString());
  }

  async searchJobs(keyword: string, locations: string): Promise<void> {
    await this.quickSearch.click();
    await this.keywords.fill(keyword);
    await this.locations.fill(locations);
    await this.search.click();
  }
}
