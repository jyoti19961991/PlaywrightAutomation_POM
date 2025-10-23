import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { chromium } from 'playwright';
import { Loginpage } from '../pages/Loginpage.js';
import { Productspage } from '../pages/Productspage.js';


let browser;
let page;
let loginpage;
let productspage


Given('User is logged in and on Products page', async () => {
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();

    loginpage = new Loginpage(page);
    await loginpage.Goto();
    await loginpage.Enterusernamepassword();
    await loginpage.ClickOnLogin();
});

When('Header section should be visible', async () => {
    productspage = new Productspage(page);
    await productspage.HeaderValidation();


});

Then('Product list should be visible', async () => {
    //Product list validation
    await productspage.productlist();

});

Then('First product details should be visible', async () => {
    await productspage.ProductDetailsValidation();
});


Then('Add to cart button validation', async () => {

    await productspage.Addtocartbuttonvalidation();

});

Then('Filter option should be visible and working', async () => {

    //Filter validation
    await productspage.FilterValidation();
    await browser.close();

});
