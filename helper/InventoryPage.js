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
        this.shoppingCart = page.locator('.shopping_cart_badge');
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
        await this.menuButton.click({ force: true });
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

    async addMultipleItemsToCart(itemNames) {
        for (const name of itemNames) {
            await this.addItemToCartByName(name);
        }
    }

    async verifyCartItemCount(expectedCount) {
        const itemCount = this.shoppingCart;
        await expect(itemCount).toHaveText(expectedCount.toString());
    }

    async sortBy(option) {
        await this.productContainer.selectOption({ label: option });
    }

    async getItemNames() {
        return await this.page.locator('.inventory_item_name').allTextContents();
    }

    async getItemPrices() {
        const priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
        return priceTexts.map((text) => Number(text.replace('$', '')));
    }

    async assertNamesSortedDesc() {
        const names = await this.getItemNames();
        const expected = [...names].sort((a, b) => b.localeCompare(a));
        await expect(names).toEqual(expected);
    }

    async assertPricesSortedAsc() {
        const prices = await this.getItemPrices();
        const expected = [...prices].sort((a, b) => a - b);
        await expect(prices).toEqual(expected);
    }

    async assertSortOptions() {
        const options = await this.productContainer.locator('option').allTextContents();
        await expect(options).toEqual([
            'Name (A to Z)',
            'Name (Z to A)',
            'Price (low to high)',
            'Price (high to low)'
        ]);
    }
}