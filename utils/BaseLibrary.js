class BaseLibrary {
  constructor(page) {
    this.page = page;
  }

  async launchApplication(url) {
    await this.page.goto(url);
  }

  async getPageTitle() {
    return this.page.title();
  }

  async getCurrentURL() {
    return this.page.url();
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }
}

module.exports = { BaseLibrary };