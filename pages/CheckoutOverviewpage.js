import { expect } from "@playwright/test";

export class CheckoutOverviewpage {
        constructor(page) {
        this.page = page;  
        this.checkoutpagetitle = '.title';
        this.itemquantity = '[data-test="item-quantity"]';
            this.summaryinfosection = '.summary_info',
            this.paymentinfolabel = '[data-test="payment-info-label"]',
            this.paymentvalue = '[data-test="payment-info-value"]',
            this.shippinginfolabel = '[data-test="shipping-info-label"]',
            this.shippinginfo = '[data-test="shipping-info-value"]',
            this.totalinfolabel = '[data-test="total-info-label"]',
            this.subtotallabel = '.summary_subtotal_label',
            this.taxsummarylabel = '.summary_tax_label',
            this.cancelbutton = '#cancel',
            this.finishButton = page.locator('#finish');

    }


    async CheckoutOverviewpageitemqty() {
        const quantityLocator = this.page.locator(this.itemquantity);
        await expect(quantityLocator).toHaveText('1');
    }

    async VerifyCheckoutOverviewTitle() {
        await expect(this.page.locator(this.checkoutpagetitle)).toHaveText('Checkout: Overview');
    }

    async Summarysection() {
        await expect(this.page.locator(this.summaryinfosection)).toBeVisible()

    }

    async PaymentInformation() {
        await expect(this.page.locator(this.paymentinfolabel)).toBeVisible()
        await expect(this.page.locator(this.paymentvalue)).toBeVisible()
    }

    async Shippinginformation() {
        await expect(this.page.locator(this.shippinginfolabel)).toBeVisible()
        await expect(this.page.locator(this.shippinginfo)).toBeVisible()
    }

    async TotalPricesection() {
        await expect(this.page.locator(this.totalinfolabel)).toBeVisible()
        await expect(this.page.locator(this.subtotallabel)).toBeVisible()
        await expect(this.page.locator(this.taxsummarylabel)).toBeVisible()
    }

    async Cancelbutton() {
        await expect(this.page.locator(this.cancelbutton)).toBeVisible()
    }

    async Finishbutton() {
    await this.finishButton.waitFor({ state: 'visible' });
    await this.finishButton.click();
  }
}


