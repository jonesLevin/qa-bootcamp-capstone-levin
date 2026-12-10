import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly sortSelect: Locator;
  readonly searchInput: Locator;
  readonly searchSubmit: Locator;
  readonly searchResults: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortSelect = page.locator('[data-test="sort"]');
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchSubmit = page.locator('[data-test="search-submit"]');
    this.searchResults = page.locator('[data-test="search_completed"]');
    this.productNames = this.searchResults.locator('[data-test="product-name"]');
    this.productPrices = this.searchResults.locator('[data-test="product-price"]');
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

  async getProductNames(): Promise<string[]> {
    const names = await this.productNames.allTextContents();
    return names.map(n => n.trim());
  }

  async getProductPrices(): Promise<number[]> {
    const prices = await this.productPrices.allTextContents();
    return prices.map(p => parseFloat(p.replace(/[^0-9.]/g, '')));
  }
}