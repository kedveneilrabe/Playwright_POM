import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

type Fixtures = {
  homePage: HomePage;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
});

// Runs before EVERY test
test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  await expect(page).toHaveTitle(/TodoMVC/);
});

// Runs after EVERY test – closes the page (browser tab)
test.afterEach(async ({ page }) => {
  await page.close();
});

export { expect };
