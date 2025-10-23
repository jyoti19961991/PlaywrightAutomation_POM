export class Loginpage{
    constructor(page){
        this.page=page
        this.Loginpagecontainer = ".login_container";
        this.textSwagLabs = "text=Swag Labs";
        this.loginLogo = ".login_logo";
        this.usernameField = "#user-name";
        this.passwordField = "#password";
        this.loginButton = "#login-button";
        this.appLogo = ".app_logo";
    
    }

    async Goto(){
        await this.page.goto("https://www.saucedemo.com/")
    }

     async UIValidation(){
        await this.page.locator(this.Loginpagecontainer).isVisible()
        await this.page.locator(this.textSwagLabs).isVisible()
        await this.page.locator(this.loginLogo).isVisible()
    }

    async Enterusernamepassword(){
        await this.page.locator(this.usernameField).fill("standard_user")
       await  this.page.locator(this.passwordField).fill("secret_sauce")
    }

    async ClickOnLogin(){
        await this.page.locator(this.loginButton).click()
    }

    async ValidateLogin(){
        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
        await this.page.locator(this.appLogo).isVisible()
    }
   

}

