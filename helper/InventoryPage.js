import { expect } from "@playwright/test";

export class InventoryPage {
    // Constructor initializes the page object and locates inventory items
    constructor(page) {
        this.page = page;
        this.inventoryItems = page.locator('.inventory_item');
    }

    // Verify that the inventory page has loaded by checking if items are present
    async assertInventoryLoaded() {
        const count = await this.inventoryItems.count();
        await expect(count).toBeGreaterThan(0);
    }
}