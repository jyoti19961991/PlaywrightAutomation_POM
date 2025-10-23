import {  expect } from '@playwright/test';
export class Productspage{

    constructor(page){

        this.page=page

        this.headercontainer= '#header_container';
        this.appLogo = ".app_logo";
        this.title = ".title";
        this.hamburgerbutton= '.bm-burger-button';
        this.Productlist= '.inventory_list';
        this.imagelink= '#item_4_img_link';
        this.itemname= '.inventory_item_name';
        this.itemdec= '.inventory_item_desc';
        this.itemprice= '.inventory_item_price';
        this.addtocartbutton = '.inventory_item button';
        this.shoppingcarrtcontainer= '.shopping_cart_container';
        this.shoppingcartbadge= '.shopping_cart_badge';
        this.Filtersorticon = '.product_sort_container';

}

async HeaderValidation(){
    await this.page.locator(this.headercontainer).isVisible()
    await this.page.locator(this.appLogo).isVisible();
    await this.page.locator(this.title).isVisible();
    await this.page.locator(this.hamburgerbutton).isVisible()

}

async productlist(){
  await this.page.locator(this.Productlist).isVisible()
}

async ProductDetailsValidation(){
    await this.page.locator(this.imagelink).isVisible()
    const productname = await this.page.locator(this.itemname).first().textContent()
    console.log("First product name is " + productname)
    const Productdec = await this.page.locator(this.itemdec).nth(0).textContent()
    console.log("First product description is " + Productdec)
    await this.page.locator(this.itemprice).first().isVisible()

}
//this one i created for cart page to access add to cart button function
async Clickonaddtocartbutton(){
const toggleBtn = this.page.locator(this.addtocartbutton).first(); // first product
        // Click to add
        await toggleBtn.click();

}

async Addtocartbuttonvalidation(){
   //Add to cart button validation
       const toggleBtn = this.page.locator(this.addtocartbutton).first(); // first product
       // Click to add
       await toggleBtn.click();
       await expect(toggleBtn).toHaveText('Remove');
   
       //  Click on the first "Add to cart" button
       await this.page.locator( this.shoppingcarrtcontainer).isVisible()
   
       //  Verify that cart icon shows "1"
       const cartBadge = this.page.locator(this.shoppingcartbadge);
       await expect(cartBadge).toHaveText('1');
   
       // Click to remove
       await toggleBtn.click();
       await expect(toggleBtn).toHaveText('Add to cart');
}

async FilterValidation(){
    await this.page.locator(this.Filtersorticon).isVisible()
    await this.page.locator(this.Filtersorticon).selectOption('Price (low to high)')
}   
}

