const { test, expect } = require('@playwright/test');
const { BaseLibrary } = require('../utils/BaseLibrary');
const { PracticePage } = require('../PageObject/PracticePage');
const data = require('../testData/testData');

test.describe('Alerts and Browser Windows', () => {
  test.beforeEach(async ({ page }) => {
    await new BaseLibrary(page).launchApplication(data.url);
  });

  test('TC_018 - Handle simple alert', async ({ page }) => {
    const p = new PracticePage(page);
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      await dialog.accept();
    });
    await p.simpleAlertButton.click();
  });

  test('TC_019 - Accept confirmation alert', async ({ page }) => {
    const p = new PracticePage(page);
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      await dialog.accept();
    });
    await p.confirmAlertButton.click();
  });

  test('TC_020 - Dismiss confirmation alert', async ({ page }) => {
    const p = new PracticePage(page);
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      await dialog.dismiss();
    });
    await p.confirmAlertButton.click();
  });

  test('TC_021 - Enter text in prompt alert', async ({ page }) => {
    const p = new PracticePage(page);
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('prompt');
      await dialog.accept('Playwright Test');
    });
    await p.promptAlertButton.click();
  });

  test('TC_022 - Open new tab', async ({ page, context }) => {
    const p = new PracticePage(page);
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      p.newTabButton.click()
    ]);
    await newPage.waitForLoadState();
    expect(newPage.url()).not.toBe(page.url());
    await newPage.close();
  });

  test('TC_023 - Open popup window', async ({ page, context }) => {
    const p = new PracticePage(page);
    const popupPromise = context.waitForEvent('page');
    await p.popupButton.click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(popup.url()).not.toBe('about:blank');
    await popup.close();
  });
});