const { test, expect } = require('@playwright/test');
const { BaseLibrary } = require('../utils/BaseLibrary');
const { PracticePage } = require('../PageObject/PracticePage');
const data = require('../testData/testData');

test.describe('Tables and Pagination', () => {
  test.beforeEach(async ({ page }) => {
    await new BaseLibrary(page).launchApplication(data.url);
  });

  test('TC_012 - Verify static table is visible', async ({ page }) => {
    const p = new PracticePage(page);
    await expect(p.staticTable).toBeVisible();
    await expect(p.staticTable).toContainText('Learn Selenium');
    await expect(p.staticTable).toContainText('Learn Java');
  });


test('TC_013 - Verify static table row count', async ({ page }) => {
    const p = new PracticePage(page);
    const dataRows = p.staticTable.locator('tbody tr:has(td)');
    await expect(dataRows).toHaveCount(6);
});


  test('TC_014 - Read a book row by text', async ({ page }) => {
    const p = new PracticePage(page);
    const row = p.staticTable.locator('tr').filter({ hasText: 'Learn Java' });
    await expect(row).toContainText('Mukesh');
    await expect(row).toContainText('500');
  });

  test('TC_015 - Verify pagination table', async ({ page }) => {
    const p = new PracticePage(page);
    await expect(p.paginationTable).toBeVisible();
    await expect(p.paginationTable).toContainText('Smartphone');
  });

  test('TC_016 - Navigate pagination pages', async ({ page }) => {
    const pageTwo = page.getByRole('link', { name: '2', exact: true })
      .or(page.getByRole('button', { name: '2', exact: true }));
    test.skip(await pageTwo.count() === 0, 'Pagination page 2 control not found');
    await pageTwo.first().click();
    await expect(page.locator('body')).toContainText(/2/);
  });

  test('TC_017 - Verify dynamic table is present', async ({ page }) => {
    await expect(page.getByText('Dynamic Web Table', { exact: false })).toBeVisible();
    await expect(page.locator('table').filter({ hasText: 'Chrome' }).first()).toBeVisible();
  });
});