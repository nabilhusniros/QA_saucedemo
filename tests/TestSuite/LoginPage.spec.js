import { test } from '@playwright/test';
import { LoginPage } from '../../helper/LoginPage.js';
import { InventoryPage } from '../../helper/InventoryPage.js';

test.beforeEach(async ({ page }) => {
    // Initialize LoginPage object
    const loginPage = new LoginPage(page);
    // Navigate to the login page before each test
    await loginPage.navigate();
});

test.describe('Login Page Tests', () => {
    test('ID-001 | Login Page | Title displays correctly on page load', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.assertPageTitle();
    });

    test('ID-002 | Login Page | Successful Login with Valid Credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('standard_user', 'secret_sauce');
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.assertPageTitle();
        await inventoryPage.assertInventoryLoaded();
    });

    test('ID-003 | Login Page | Unsuccessful Login with Invalid Credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('problem_user', 'secret_sauce234');
        await loginPage.errorMessage.waitFor('Epic sadface: Username and password do not match any user in this service');
    });
});