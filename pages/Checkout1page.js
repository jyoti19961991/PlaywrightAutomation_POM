import { expect } from '@playwright/test';

export class Checkout1page{
    constructor(page){
        this.page=page
        
    //Playwright’s expect(...).toBeVisible() only works with Locator objects, not plain selectors.
    this.Checkout1pagetitle = page.locator('text=Checkout: Your Information');
    this.Firstnamefield = page.locator('#first-name');
    this.Lastnamefield = page.locator('#last-name');
    this.Postalcodefield = page.locator('#postal-code');
    this.Continuebutton = page.locator('#continue');
    this.Cancelbutton = page.locator('#cancel');
}

async Checkout1pagetitleValidation(){        
 await expect(this.Checkout1pagetitle).toBeVisible()
}


async FillCheckoutForm(){
    await expect(this.Firstnamefield).toBeVisible();
     await this.Firstnamefield.fill('John');
     await expect(this.Lastnamefield).toBeVisible();
     await this.Lastnamefield.fill('Wick');
     await expect(this.Postalcodefield).toBeVisible();
     await this.Postalcodefield.fill('12345');
     await expect(this.Continuebutton).toBeVisible();
     await expect(this.Cancelbutton).toBeVisible();
}

async ClickonContinuebutton(){
 await this.Continuebutton.click();
    
}

}

