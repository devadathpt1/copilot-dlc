import type { Page } from '@playwright/test';
export class DemoPage {
 constructor(private readonly page: Page) {}
 async open(){await this.page.setContent('<label>Email <input type="email" required></label><button>Continue</button>');}
 get email(){return this.page.getByLabel('Email');}
}
