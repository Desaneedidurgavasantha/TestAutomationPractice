const { test, expect } = require('@playwright/test');
const path = require('path');
const { BaseLibrary } = require('../utils/BaseLibrary');
const { PracticePage } = require('../PageObject/PracticePage');
const { PracticeAction } = require('../PageAction/PracticeAction');
const data = require('../testData/testData');

test.describe('Data Entry Form and Form Controls', () => {
  test.beforeEach(async ({ page }) => {
    const base = new BaseLibrary(page);
    await base.launchApplication(data.url);
  });

  test('TC_001 - Verify page title and URL', async ({ page }) => {
    const base = new BaseLibrary(page);
    await expect(page).toHaveTitle(/Automation Testing Practice/i);
    await expect(page).toHaveURL(data.url);
    expect(await base.getCurrentURL()).toContain('testautomationpractice.blogspot.com');
  });

  test('TC_002 - Enter valid data in text fields', async ({ page }) => {
    const action = new PracticeAction(page);
    await action.enterFormDetails(data.form);
    await action.verifyFormDetails(data.form);
  });

  test('TC_003 - Select Male radio button', async ({ page }) => {
    const p = new PracticePage(page);
    await p.male.check();
    await expect(p.male).toBeChecked();
    await expect(p.female).not.toBeChecked();
  });

  test('TC_004 - Select Female radio button', async ({ page }) => {
    const p = new PracticePage(page);
    await p.female.check();
    await expect(p.female).toBeChecked();
    await expect(p.male).not.toBeChecked();
  });

  test('TC_005 - Select multiple days', async ({ page }) => {
    const p = new PracticePage(page);
    for (const day of ['Sunday', 'Monday', 'Friday']) {
      await p.days(day).check();
      await expect(p.days(day)).toBeChecked();
    }
  });

  test('TC_006 - Uncheck a selected day', async ({ page }) => {
    const p = new PracticePage(page);
    await p.days('Sunday').check();
    await p.days('Sunday').uncheck();
    await expect(p.days('Sunday')).not.toBeChecked();
  });

  test('TC_007 - Select country dropdown option', async ({ page }) => {
    const p = new PracticePage(page);
    await p.country.selectOption({ label: 'India' });
    await expect(p.country).toHaveValue(/India/i);
  });

  test('TC_008 - Select color dropdown option', async ({ page }) => {
    const p = new PracticePage(page);
    const options = await p.colors.locator('option').allTextContents();
    test.skip(options.length < 2, 'Color dropdown has no selectable options');
    await p.colors.selectOption({ index: 1 });
    await expect(p.colors).not.toHaveValue('');
  });

  test('TC_009 - Fill date fields', async ({ page }) => {
    const dateInputs = page.locator('input');
console.log(await dateInputs.evaluateAll(inputs =>
    inputs.map(input => ({
        id: input.id,
        name: input.name,
        placeholder: input.placeholder
    }))
));
  });

  test('TC_010 - Upload a single file', async ({ page }) => {
    const p = new PracticePage(page);
    const file = path.resolve(data.uploadFile);
    await p.singleFile.setInputFiles(file);
    await expect(p.singleFile).toHaveValue(/sample\.txt/);
  });

  test('TC_011 - Upload multiple files', async ({ page }) => {
    const p = new PracticePage(page);
    const files = data.uploadFiles.map(f => path.resolve(f));
    await p.multipleFiles.setInputFiles(files);
    const selected = await p.multipleFiles.evaluate(el => el.files.length);
    expect(selected).toBe(2);
  });
});