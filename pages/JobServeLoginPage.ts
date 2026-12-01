import type { Locator, Page } from '@playwright/test';

export class JobServeLoginPage {
  constructor(private readonly page: Page) {}

  get email(): Locator {
    return this.page.locator('#txbEmail');
  }

  get password(): Locator {
    return this.page.locator('#txbPassword');
  }

  get publicComputer(): Locator {
    return this.page.locator('#chkPublicComputer');
  }

  get signIn(): Locator {
    return this.page.locator('#btnlogin');
  }

  get allowEssentialCookies(): Locator {
    return this.page.getByRole('link', { name: /allow essential cookies/i }).first();
  }

  async open(): Promise<void> {
    await this.page.goto(process.env.APP_BASE_URL as string);

    if (await this.allowEssentialCookies.isVisible()) {
      await this.allowEssentialCookies.click();
    }

    await this.email.waitFor({ state: 'visible' });
  }

  async signInWith(username: string, password: string): Promise<void> {
    await this.email.fill(username);
    await this.password.fill(password);
    await this.signIn.click();
  }
}
