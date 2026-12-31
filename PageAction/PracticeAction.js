const { expect } = require('@playwright/test');
const { PracticePage } = require('../PageObject/PracticePage');

class PracticeAction {
  constructor(page) {
    this.page = page;
    this.practice = new PracticePage(page);
  }

  async enterFormDetails(data) {
    await this.practice.name.fill(data.name);
    await this.practice.email.fill(data.email);
    await this.practice.phone.fill(data.phone);
    await this.practice.address.fill(data.address);
  }

  async selectGender(gender) {
    if (gender.toLowerCase() === 'male') await this.practice.male.check();
    else if (gender.toLowerCase() === 'female') await this.practice.female.check();
    else throw new Error(`Unsupported gender: ${gender}`);
  }

  async selectDays(days) {
    for (const day of days) await this.practice.days(day).check();
  }

  async selectCountry(value) {
    await this.practice.country.selectOption({ label: value });
  }

  async selectColor(value) {
    await this.practice.colors.selectOption({ label: value });
  }

  async uploadOneFile(filePath) {
    await this.practice.singleFile.setInputFiles(filePath);
  }

  async uploadMultipleFiles(filePaths) {
    await this.practice.multipleFiles.setInputFiles(filePaths);
  }

  async verifyFormDetails(data) {
    await expect(this.practice.name).toHaveValue(data.name);
    await expect(this.practice.email).toHaveValue(data.email);
    await expect(this.practice.phone).toHaveValue(data.phone);
    await expect(this.practice.address).toHaveValue(data.address);
  }
}

module.exports = { PracticeAction };