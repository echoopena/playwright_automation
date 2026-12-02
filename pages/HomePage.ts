import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly logo: Locator;
  readonly loginButton: Locator;
  readonly logOutButton: Locator;
  readonly fromField: Locator;
  readonly toField: Locator;
  readonly searchButton: Locator;
  readonly departreturnDateField: Locator;


  constructor(private page: Page) {
    this.logo = page.getByRole('link', { name: 'Go to the cheapflights' });
    this.loginButton = page.getByRole('button', { name: 'Sign in' });
    this.logOutButton = page.getByRole('button', { name: 'Sign out' });
    this.fromField = page.getByRole('combobox', { name: 'Origin location' });
    this.toField = page.getByRole('combobox', { name: 'Ask anything' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.departreturnDateField = page.getByRole('button', { name: 'Departure  -  Return' });

  }

  async open() {
    await this.page.goto('/');
  }

async search(from: string, to?: string, dates?: { depart: string; back: string }) {
  await this.fillSearchForm(from, to, dates);
  await this.searchButton.click();
}


async searchAndGetResultsTab(from: string, to: string, dates: { depart: string; back: string }): Promise<Page> {
  await this.fillSearchForm(from, to, dates);

  const [resultsTab] = await Promise.all([
    this.page.context().waitForEvent('page'),
    this.searchButton.click(),
  ]);

  await resultsTab.waitForLoadState('domcontentloaded');
  return resultsTab;
}

private async fillSearchForm(from: string, to?: string, dates?: { depart: string; back: string }) {
  await this.pickAirport(this.fromField, from);
  if (to) await this.pickAirport(this.toField, to);
  if (dates) {
    await this.departreturnDateField.click();
    await this.dayCell(dates.depart).click();
    await this.dayCell(dates.back).click();
  }
}

  private dayCell(isoDate: string): Locator {
    return this.page.locator(`[aria-label="${this.toCalendarLabel(isoDate)}"]`);
  }

  private toCalendarLabel(isoDate: string): string {
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const [year, month, day] = isoDate.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();

   return `${weekdays[weekday]}, ${day} ${months[month - 1]}, ${year}`;
  }
  
 


  private async pickAirport(field: Locator, code: string) {
    await this.removeSelectedAirport(field);
    await field.click();
    await this.page.keyboard.type(code, { delay: 80 });
    await this.page.getByRole('option').first().click();
}


   private async removeSelectedAirport(field: Locator) {
    const fieldContainer = this.page
      .locator('[aria-label="Flight origin input"], [aria-label="Flight destination input"]')
      .filter({ has: field });
    const removeButton = fieldContainer.getByRole('button', { name: 'Remove value' });

    if (await removeButton.count() > 0) {
      await removeButton.first().click();
    }
}
}
