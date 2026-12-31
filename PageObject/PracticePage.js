class PracticePage {
  constructor(page) {
    this.page = page;

    // Data entry form
    this.name = page.locator('#name');
    this.email = page.locator('#email');
    this.phone = page.locator('#phone');
    this.address = page.locator('#textarea');

    // Form controls
    this.male = page.locator('#male');
    this.female = page.locator('#female');
    this.days = (day) => page.getByLabel(day, { exact: true });
    this.country = page.locator('#country');
    this.colors = page.locator('#colors');
    this.animals = page.locator('#animals');

    // Date fields
    this.datepicker = page.locator('#datepicker');
    this.datepicker2 = page.locator('#txtDate');
    this.startDate = page.locator('#start-date');
    this.endDate = page.locator('#end-date');
    this.dateRangeSubmit = page.getByRole('button', { name: /submit/i });

    // File upload
    this.singleFile = page.locator('input[type="file"]').nth(0);
    this.multipleFiles = page.locator('input[type="file"]').nth(1);

    // Tables
    this.staticTable = page.locator('table').filter({ has: page.getByText('Learn Selenium', { exact: true }) });
    this.paginationTable = page.locator('table').filter({ has: page.getByText('Smartphone', { exact: true }) });

    // Alerts and browser windows
    this.simpleAlertButton = page.getByRole('button', { name: /simple alert/i });
    this.confirmAlertButton = page.getByRole('button', { name: /confirmation alert/i });
    this.promptAlertButton = page.getByRole('button', { name: /prompt alert/i });
    this.newTabButton = page.getByRole('button', { name: /new tab/i });
    this.popupButton = page.getByRole('button', { name: /popup windows/i });

    // Mouse actions
    this.hoverButton = page.getByRole('button', { name: /point me/i });
    this.copyField1 = page.locator('#field1');
    this.copyField2 = page.locator('#field2');
    this.copyButton = page.getByRole('button', { name: /copy text/i });

    // Drag and drop / slider
    this.dragSource = page.locator('#draggable');
    this.dropTarget = page.locator('#droppable');
    this.slider = page.locator('input[type="range"]');

    // Scrolling dropdown
    this.scrollingDropdown = page.getByPlaceholder(/select an item/i);
  }
}

module.exports = { PracticePage };