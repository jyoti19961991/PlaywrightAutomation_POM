import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage.js';
import { Productspage } from '../pages/Productspage.js';
import { Cartpage } from '../pages/Cartpage.js';
import { Checkout1page } from '../pages/Checkout1page.js';
import { CheckoutOverviewpage } from '../pages/CheckoutOverviewpage.js';

let loginpage;
let productspage;
let cartpage;
let checkoutpage1;
let checkoutoverviewpage;

Given('User is logged in and on Products page and clicks on the Checkout button, Navigate to checkoutoverview page',
{ timeout: 10 * 1000 }, async function () {
    loginpage = new Loginpage(this.page);
    await loginpage.Goto();
    await loginpage.Enterusernamepassword();
    await loginpage.ClickOnLogin();

    productspage = new Productspage(this.page);
    await productspage.Clickonaddtocartbutton();

    cartpage = new Cartpage(this.page);
    await cartpage.ClickOnCartIcon();
    await cartpage.CheckoutButton();

    
    checkoutpage1 = new Checkout1page(this.page);
    await checkoutpage1.FillCheckoutForm();
    await checkoutpage1.ClickonContinuebutton();
});

When('Verify that user is on Checkout: Overview page', { timeout: 10 * 10000 }, async function () {
    checkoutoverviewpage = new CheckoutOverviewpage(this.page);
    await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
});

Then('Verify checkoutoverview page UI validation', async function () {
    checkoutoverviewpage = new CheckoutOverviewpage(this.page);
    await checkoutoverviewpage.VerifyCheckoutOverviewTitle();
    await checkoutoverviewpage.CheckoutOverviewpageitemqty();
    await checkoutoverviewpage.Summarysection();
    await checkoutoverviewpage.PaymentInformation();
    await checkoutoverviewpage.Shippinginformation();
    await checkoutoverviewpage.TotalPricesection();
});

Then('Click on finishbutton to place the order',{ timeout: 20 * 1000 }, async function () {
     await checkoutoverviewpage.Finishbutton();
});


