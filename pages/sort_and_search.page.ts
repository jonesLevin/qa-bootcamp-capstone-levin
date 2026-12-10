import { Page, Locator } from '@playwright/test';

export class HomePage {
  page: Page;
  sortSelect: Locator;
  searchInput: Locator;
  searchSubmit: Locator;
  searchResults: Locator;
  productNames: Locator;
  productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortSelect = page.locator('[data-test="sort"]');
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchSubmit = page.locator('[data-test="search-submit"]');
    this.searchResults = page.locator('[data-test="search_completed"]');
    this.productNames = page.locator('[data-test="search_completed"] [data-test="product-name"]');
    this.productPrices = page.locator('[data-test="search_completed"] [data-test="product-price"]');
  }

  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  async sortBy(option: string) {
    await this.sortSelect.selectOption(option);
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchSubmit.click();
  }

  async waitForResults() {
    await this.searchResults.waitFor({ state: 'visible' });
    await this.productNames.first().waitFor({ state: 'visible' });
  }

  async getProductNames() {
    const rawNames = await this.productNames.allTextContents();
    const names = [];
    for (let i = 0; i < rawNames.length; i++) {
      names.push(rawNames[i].trim());
    }
    return names;
  }

  async getProductPrices() {
    const rawPrices = await this.productPrices.allTextContents();
    const prices = [];
    for (let i = 0; i < rawPrices.length; i++) {
      const cleaned = rawPrices[i].replace(/[^0-9.]/g, '');
      prices.push(parseFloat(cleaned));
    }
    return prices;
  }
}