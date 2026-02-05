import { expect } from "@playwright/test";

export class LoginPage {
    constructor(page) {
        this.page = page;

        //Define locators
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');


        // Constants
        this.pageTitle = 'Swag Labs';
    }

    //Navigate methods
    async navigate() {
        await this.page.goto('/');
    }

    //Action methods
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    //Verification methods
    async assertPageTitle() {
        await expect(this.page).toHaveTitle(this.pageTitle);
    }
}