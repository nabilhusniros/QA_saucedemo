import { expect } from "@playwright/test";

export class InventoryPage {
    // Define all locators
    constructor(page) {
        this.page = page;
        this.inventoryItems = page.locator('.inventory_item');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.closeMenuButton = page.locator('#react-burger-cross-btn');
        this.menuItems = page.locator('.bm-item-list a');
        this.productContainer = page.locator('.product_sort_container');
        this.title = page.locator('.title');
        this.addToCartButtons = page.locator('button.btn_inventory');
    }

    // Verify that the inventory page has loaded by checking if items are present
    async assertInventoryLoaded() {
        const count = await this.inventoryItems.count();
        await expect(count).toBeGreaterThan(0);
    }

    async assertPageTitle() {
        await expect(this.title).toHaveText('Products');
    }

    async addItemToCartByName(itemName) {
        const item = this.page.locator('.inventory_item').filter({ hasText: itemName });
        const addToCartButton = item.locator('button.btn_inventory');
        await addToCartButton.click();
    }

    async openMenu() {
        await this.menuButton.click();
        await this.page.waitForSelector('.bm-item-list', { state: 'visible' });
        await expect(this.menuItems.first()).toBeVisible();
    }

    async assertMenuItems() {
        await expect(this.menuItems.nth(0)).toHaveText('All Items');
        await expect(this.menuItems.nth(1)).toHaveText('About');
        await expect(this.menuItems.nth(2)).toHaveText('Logout');
        await expect(this.menuItems.nth(3)).toHaveText('Reset App State');
    }

    async closeMenu() {
        await this.closeMenuButton.click();
    }
}