import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ResultsPage } from '../../pages/ResultsPage';
import { routes, dates, patterns, expected, timeouts } from '../../utils/flightData';

test.describe('Flight search', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.open();
  });

  test('from field is on the left of the to field', async () => {
    const from = await home.fromField.boundingBox();
    const to = await home.toField.boundingBox();

    expect(from!.x).toBeLessThan(to!.x);
  });

  test('search without a destination stays on the home page', async ({ page }) => {
    await home.search(routes.sydneyToMelbourne.from);

    await expect(page).not.toHaveURL(patterns.resultsUrl);
  });

  test.describe('valid search', () => {
    let resultsTab: Page;
    let results: ResultsPage;

    test.beforeEach(async () => {
      const { from, to } = routes.sydneyToMelbourne;

      resultsTab = await home.searchAndGetResultsTab(from, to, {
        depart: dates.searchDepart,
        back: dates.searchBack,
      });
      results = new ResultsPage(resultsTab);
      await results.waitForResults();
    });

    test('opens the results page for the chosen route', async () => {
      const { from, to } = routes.sydneyToMelbourne;

      await expect(resultsTab).toHaveURL(new RegExp(`${from}-${to}`), { timeout: timeouts.searchNavigation });
    });

    test('lists flights with a price and departure and arrival times', async () => {
      expect(await results.cards.count()).toBeGreaterThan(0);

      const firstFlight = results.cards.first();
      await expect(firstFlight).toContainText(patterns.price);

      const text = await firstFlight.innerText();
      const times = text.match(patterns.time) ?? [];
      expect(times.length).toBeGreaterThanOrEqual(expected.timesPerFlight);
    });

    test('search bar is above the first flight', async () => {
      const bar = await results.searchBar.boundingBox();
      const firstCard = await results.cards.first().boundingBox();

      expect(bar!.y).toBeLessThan(firstCard!.y);
    });
  });
});