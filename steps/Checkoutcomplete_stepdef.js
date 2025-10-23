import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage.js';
import { Productspage }  from '../pages/Productspage.js';
import { Cartpage } from '../pages/Cartpage.js';
import { Checkout1page } from '../pages/Checkout1page.js';
import { CheckoutOverviewpage } from '../pages/CheckoutOverviewpage.js'
import { Checkoutcompletepage } from '../pages/Checkoutcompletepage.js';


let loginpage;
let productspage
let cartpage;
let checkoutpage1;
let checkoutoverviewpage;
let checkoutcompletepage;

Given('Login to the application and navigate to Checkout page',{ timeout: 10 * 1000 },  async function () {
    loginpage = new Loginpage(this.page);
    await loginpage.Goto();
    await loginpage.Enterusernamepassword();
    await loginpage.ClickOnLogin();

    productspage = new Productspage(this.page);
    await productspage.Clickonaddtocartbutton();

    cartpage = new Cartpage(this.page);
    await cartpage.ClickOnCartIcon();
    await cartpage.CheckoutButton()


    checkoutpage1 = new Checkout1page(this.page);
    await checkoutpage1.FillCheckoutForm()
    await checkoutpage1.ClickonContinuebutton()

});

When('Click on finishbutton and navigate to Checkoutcomplete page', { timeout: 10 * 1000 }, async function () {
    checkoutoverviewpage = new CheckoutOverviewpage(this.page);  // pass world page
    await checkoutoverviewpage.Finishbutton()
})

Then('Verify that user is on Checkout: Complete page', async function () {
    await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-complete.html')
})  

Then('Verify the message "THANK YOU FOR YOUR ORDER"', { timeout: 10 * 1000 },async function () {
    checkoutcompletepage= new Checkoutcompletepage(this.page);
    await checkoutcompletepage.VerifyCheckoutCompletepageTitle()
    await checkoutcompletepage.VerifyThankYouMessage()
    await this.browser.close();
})      
