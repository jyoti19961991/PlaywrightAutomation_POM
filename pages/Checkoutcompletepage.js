import{expect} from "@playwright/test";

export class Checkoutcompletepage {
    constructor(page) {
        this.page = page;
        this.thankyoumessage = '.complete-header';
        this.Checkoutcompletepagetitle = '.title';

    }

    async VerifyThankYouMessage() {
        const thankyoumessage = this.page.locator(this.thankyoumessage);
            await expect(thankyoumessage).toHaveText('Thank you for your order!');
    }   

    async VerifyCheckoutCompletepageTitle() {
        await this.page.locator(this.Checkoutcompletepagetitle).isVisible();
    }   
}   