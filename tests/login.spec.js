// @ts-check
import { test, expect } from '@playwright/test';
import LoginPage from '../Pages/Loginpage.js';
import { log } from 'node:console';

test('User Successfull login with valid credentials', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigateUrl();
  await login.Login('sultan','sultan@#');
  // await expect(page).toHaveURL(login.dashboardURL);
  await page.pause();

});