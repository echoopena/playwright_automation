import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Logo and login button', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.open();
  });

  test('logo is displayed', async () => {
    await expect(home.logo).toBeVisible();
  });

  test('login button is displayed and enabled', async () => {
    await expect(home.loginButton).toBeVisible();
    await expect(home.loginButton).toBeEnabled();
  });


  test('logo is on the left of the login button', async () => {
    const logo = await home.logo.boundingBox();
    const login = await home.loginButton.boundingBox();

    expect(logo!.x).toBeLessThan(login!.x);
  });


  test('no log out button for a visitor', async () => {
    await expect(home.logOutButton).toHaveCount(0);
  });
});
