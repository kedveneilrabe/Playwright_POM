import { Locator , expect} from '@playwright/test';

export class Utility {
  // Click an element after ensuring it is visible
  static async click(element: Locator) {
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  // Fill text into an input element
  static async fill(element: Locator, text: string) {
    await element.waitFor({ state: 'visible' });
    await element.fill(text);
  }

  // Check an element after ensuring it is visible
  static async check(element: Locator) {
    await element.waitFor({ state: 'visible' });
    await element.check();
    await expect(element).toBeChecked();
  }

  // Press a key (e.g., Enter) on an element
  static async press(element: Locator, key: string) {
    await element.waitFor({ state: 'visible' });
    await element.press(key);
  }

  // Assert element is visible
  static async toBeVisible(element: Locator) {
    await expect(element).toBeVisible();
  }

  // Assert element has expected text
  static async toHaveText(element: Locator, expectedText: string) {
    await expect(element).toHaveText(expectedText);

  }

  // Assert element to contain text
  static async toContainText(element: Locator, expectedText: string) {
    await expect(element).toContainText(expectedText);

  }
}