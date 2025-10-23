export class Cartpage {
    constructor(page) {
        this.page = page
        this.Carticon = '.shopping_cart_link',
            this.CartItem = '.cart_item',
            this.Cartlist = '.cart_list',
            this.Cartitem = '.cart_item',
            this.Carttitle = '.title',
            this.Cartquantity = '.cart_quantity',
            this.CartitemLabel = '.cart_desc_label',
            this.CartitemPrice = '.inventory_item_price',
            this.Cartitemname = '.inventory_item_name',
            this.Cartitemdescription = '.inventory_item_desc'
        this.Removebutton = 'text=Remove',
            this.Continueshopping = '#continue-shopping',
            this.Checkoutbutton = '#checkout'

    }

    async ClickOnCartIcon() {
        this.page.locator(this.Carticon).click();

    }

    async CartItemsCount() {
        const cartItem = this.page.locator(this.CartItem);
        const itemCount = await cartItem.count();
        console.log("Number of items in the cart: " + itemCount);

    }

    async CartList() {
        await this.page.locator(this.Cartlist).isVisible()
    }

    async CartItems() {
        await this.page.locator(this.CartItem).isVisible()
    }

    async CartTitle() {
        await this.page.locator(this.Carttitle).isVisible()
    }

    async CartQuantity() {
        await this.page.locator(this.Cartquantity).first().isVisible()
    }

    async CartItemLabel() {
        await this.page.locator(this.CartitemLabel).isVisible()
    }

    async CartItemPrice() {
        this.page.locator(this.CartitemPrice).isVisible()
    }

    async CartItemNamdDescription() {
        this.page.locator(this.Cartitemname).isVisible()
        this.page.locator(this.Cartitemdescription).isVisible()
    }

    async RemoveButton() {
        await this.page.locator(this.Removebutton).isVisible()
    }

    async ContinueShopping() {
        await this.page.locator(this.Continueshopping).click()

    }

    async CheckoutButton() {
        await this.page.locator(this.Checkoutbutton).click()
    }
}