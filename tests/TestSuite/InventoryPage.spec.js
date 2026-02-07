import { test } from '@playwright/test';
import { LoginPage } from '../../helper/LoginPage.js';
import { InventoryPage } from '../../helper/InventoryPage.js';

test.beforeEach(async ({ page }) => {
    // Initialize LoginPage object
    const loginPage = new LoginPage(page);
    // Navigate to the login page before each test
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
});

test.describe('Inventory Page Tests', () => {
    test('ID-004 | Inventory Page | Hamburger Button Display Menu Items',
        async ({ page }) => {
            const inventoryPage = new InventoryPage(page);
            await inventoryPage.assertInventoryLoaded();
            await inventoryPage.openMenu();
            await inventoryPage.assertMenuItems();
        });

    test('ID-005 | Inventory Page | Add Item to Cart from Inventory Page',
        async ({ page }) => {
            const inventoryPage = new InventoryPage(page);
            await inventoryPage.addMultipleItemsToCart([
                'Sauce Labs Backpack',
                'Sauce Labs Bike Light',
                'Sauce Labs Bolt T-Shirt',
                'Sauce Labs Fleece Jacket',
                'Sauce Labs Onesie',
                'Test.allTheThings() T-Shirt (Red)'
            ]);
            await inventoryPage.verifyCartItemCount(6);
        });

    test('ID-006 | Inventory Page | Sort Dropdown Options Text',
        async ({ page }) => {
            const inventoryPage = new InventoryPage(page);
            await inventoryPage.assertSortOptions();
        });
});