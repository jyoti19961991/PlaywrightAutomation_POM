import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, expect } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage.js';

let browser;
let page;
let loginpage;


Given('I navigate to the login page', async () => {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
  loginpage = new Loginpage(page);
  await loginpage.Goto();
});

Given('I validate the login page UI', async () => {
  await loginpage.UIValidation();
});

When('I enter valid username and password', async () => {
  await loginpage.Enterusernamepassword();
});

Then('I click the login button', async () => {
  await loginpage.ClickOnLogin();
  await browser.close();
});
