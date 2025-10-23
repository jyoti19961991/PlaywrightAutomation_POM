import { expect } from '@playwright/test';
import { chromium } from 'playwright';
import { Loginpage } from '../pages/Loginpage.js';
import { Productspage } from '../pages/Productspage.js';
import { Cartpage } from '../pages/Cartpage.js';
import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { it } from 'node:test';

let loginpage;
let productspage;
let cartpage;

Before(async function () {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

Given('the user logs in to the application with valid credentials', async function () {
    loginpage = new Loginpage(this.page);
    await loginpage.Goto();
    await loginpage.Enterusernamepassword();
    await loginpage.ClickOnLogin();
});

When('the user adds products to the cart', async function () {
    productspage = new Productspage(this.page);
    await productspage.Clickonaddtocartbutton();
});

When('click on cart icon', async function () {
    cartpage = new Cartpage(this.page);
    await cartpage.ClickOnCartIcon();

});

Then('the cart should display the added items', async function () {
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    await cartpage.CartItems();
    await cartpage.CartItemsCount();

});

Then('the cart item details should be correct', { timeout: 10 * 1000 }, async function () {
    await cartpage.CartList();
    await cartpage.CartTitle();
    await cartpage.CartQuantity();
    await cartpage.CartItemLabel();
    await cartpage.CartItemPrice();
    await cartpage.CartItemNamdDescription();


});

When('the user clicks on the Continue Shopping button', async function () {
    await cartpage.RemoveButton();
    await cartpage.ContinueShopping();

});

Then('the user should navigate to the products page', async function () {
    //Products page url
    expect(await this.page.url()).toBe('https://www.saucedemo.com/inventory.html');
});

When('the user navigates back to the cart page', async function () {
    // Navigate back
    await this.page.goBack();

    // Verify we are back on the cart page
    expect(await this.page.url()).toBe('https://www.saucedemo.com/cart.html');
});


When('clicks on the Checkout button', async function () {
    await cartpage.CheckoutButton()
});

Then('the user should be navigated to the checkout page', async function () {
    // Checkout page url
    expect(await this.page.url()).toBe('https://www.saucedemo.com/checkout-step-one.html');
});


After(async function () {
    await this.page.close();
    await this.context.close();
    await this.browser.close();
});