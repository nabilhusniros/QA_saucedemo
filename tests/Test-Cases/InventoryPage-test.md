# Inventory Page Test Cases

**Feature**: Inventory Page
**Base URL**: https://www.saucedemo.com/
**Test File**: `tests\TestSuite\InventoryPage.spec.js`
**Helper File**: `helper\InventoryPage.js`

---

## ID-004: Hamburger Button Displays Menu Items

**Priority**: Medium
**Status**: Active
**Helper Functions**: `InventoryPage.openMenu()`, `InventoryPage.assertMenuItems()`

### Preconditions

- User is logged in
- User is on the Inventory page

### Test Steps

1. Open the menu using the hamburger button
2. Verify the menu items are displayed

### Expected Results

- Menu items are visible
- Items include: All Items, About, Logout, Reset App State

---

## ID-005: Add Items to Cart from Inventory Page

**Priority**: High
**Status**: Active
**Helper Functions**: `InventoryPage.addMultipleItemsToCart(items)`, `InventoryPage.verifyCartItemCount(count)`

### Preconditions

- User is logged in
- User is on the Inventory page

### Test Steps

1. Add multiple items to the cart
2. Verify the cart badge count

### Expected Results

- Cart badge shows the correct number of items

### Test Data

- Items:
  - Sauce Labs Backpack
  - Sauce Labs Bike Light
  - Sauce Labs Bolt T-Shirt
  - Sauce Labs Fleece Jacket
  - Sauce Labs Onesie
  - Test.allTheThings() T-Shirt (Red)
- Expected count: 6

---

## ID-006: Sort Dropdown Options Text

**Priority**: Medium
**Status**: Active
**Helper Functions**: `InventoryPage.assertSortOptions()`

### Preconditions

- User is logged in
- User is on the Inventory page

### Test Steps

1. Inspect the sort dropdown options
2. Verify the option labels

### Expected Results

- Options are:
  - Name (A to Z)
  - Name (Z to A)
  - Price (low to high)
  - Price (high to low)
