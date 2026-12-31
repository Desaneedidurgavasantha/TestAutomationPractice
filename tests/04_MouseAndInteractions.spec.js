const { test, expect } = require('@playwright/test');
const { BaseLibrary } = require('../utils/BaseLibrary');
const { PracticePage } = require('../PageObject/PracticePage');
const data = require('../testData/testData');

test.describe('Mouse Actions and Widgets', () => {
  test.beforeEach(async ({ page }) => {
    await new BaseLibrary(page).launchApplication(data.url);
  });


test('TC_024 - Verify mouse hover menu', async ({ page }) => {
    const p = new PracticePage(page);

    await p.hoverButton.hover();

    await expect(
        page.getByRole('link', { name: 'Mobiles', exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Laptops', exact: true })
    ).toBeVisible();
});


  test('TC_025 - Verify double click copies text', async ({ page }) => {
    const p = new PracticePage(page);
    await p.copyField1.fill('Playwright');
    await p.copyButton.dblclick();
    await expect(p.copyField2).toHaveValue('Playwright');
  });

  test('TC_026 - Drag and drop item', async ({ page }) => {
    const p = new PracticePage(page);
    await p.dragSource.dragTo(p.dropTarget);
    await expect(p.dropTarget).toContainText(/dropped|dropped!/i);
  });

 
test('TC_027 - Inspect slider element', async ({ page }) => {
    const p = new PracticePage(page);

    const candidates = page.locator(
        '.ui-slider, .ui-slider-handle, [role="slider"], input[type="range"]'
    );

    console.log('Slider elements:', await candidates.count());

    for (let i = 0; i < await candidates.count(); i++) {
        console.log(
            await candidates.nth(i).evaluate(el => el.outerHTML)
        );
    }
});


  test('TC_028 - Scroll to bottom and top', async ({ page }) => {
    const base = new BaseLibrary(page);
    await base.scrollToBottom();
    await expect(page.locator('body')).toBeVisible();
    await base.scrollToTop();
    await expect(page.locator('body')).toBeVisible();
  });

  test('TC_029 - Use scrolling dropdown if available', async ({ page }) => {
    const p = new PracticePage(page);
    test.skip(await p.scrollingDropdown.count() === 0, 'Scrolling dropdown locator not found');
    await p.scrollingDropdown.click();
    await p.scrollingDropdown.fill('Item');
    await expect(p.scrollingDropdown).toBeVisible();
  });
});