import { Locator, Page } from '@playwright/test';

export class ResultsPage {
  readonly cards: Locator;
  readonly searchBar: Locator;

  constructor(private page: Page) {
    this.cards = page.locator('.ev1_-results-list');
    this.searchBar = page.locator('[aria-label="Flight origin input"]:visible').first();
  }

  async waitForResults() {
    await this.cards.first().waitFor({ timeout: 60_000 });
  }
}
