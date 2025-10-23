import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test';
import { chromium } from 'playwright';
import { Loginpage } from '../pages/Loginpage.js';
import { Productspage } from '../pages/Productspage.js';
import { Cartpage } from '../pages/Cartpage.js';
import { Checkout1page } from '../pages/Checkout1page.js';


let browser;
let page;
let loginpage;
let productspage
let cartpage;
let checkoutpage1


Given('User is logged in and on Products page and clicks on the Checkout button', { timeout: 10 * 1000 }, async () => {

    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();
    loginpage = new Loginpage(page);

    await loginpage.Goto();
    await loginpage.Enterusernamepassword();
    await loginpage.ClickOnLogin();



    productspage = new Productspage(page);
    await productspage.Clickonaddtocartbutton();


    cartpage = new Cartpage(page);
    await cartpage.ClickOnCartIcon();
    await cartpage.CheckoutButton()



});



When('Verify that user is on Checkout: Your Information page', async () => {
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")

});



Then('Checkout: Your Information page UI validation', { timeout: 10 * 1000 }, async () => {
    checkoutpage1 = new Checkout1page(page);
    await checkoutpage1.Checkout1pagetitleValidation()
    await checkoutpage1.FillCheckoutForm()

});



Then('Click on Continue button and navigate to Checkout: Overview page', async () => {
    await checkoutpage1.ClickonContinuebutton()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    await browser.close();

});






