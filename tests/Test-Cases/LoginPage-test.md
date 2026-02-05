# Homepage Test Cases

**Feature**: Login Page  
**Base URL**: https://www.saucedemo.com/ 
**Test File**: `tests\TestSuite\LoginPage.spec.js`  
**Helper File**: `helpers\LoginPage.js`

---

## ID-001: Title displays correctly on page load

**Priority**: High  
**Status**: Active  
**Helper Function**: `VerifyPageTitle(page)`

### Preconditions

- User navigates to base URL
- Modal popup has been dismissed

### Test Steps

1. Navigate to https://www.saucedemo.com/ 
2. Verify page title

### Expected Results

- Page title should be: "Swag Labs"

### Test Data

- Expected Title: `Swag Labs`


## ID-002: Successful Login with Valid Credentials

**Priority**: High
**Status**: Active
**Helper Functions**: `LoginPage.login(page, username, password)`, `InventoryPage.assertInventoryLoaded()`

### Preconditions

- User is on the login page
- Application is reachable

### Test Steps

1. Navigate to the login page
2. Call `loginPage.login('standard_user', 'secret_sauce')`
3. Verify the inventory page has loaded

### Expected Results

- User is redirected to the inventory page after successful login
- At least one inventory item is present on the page

### Test Data

- Username: `standard_user`
- Password: `secret_sauce`

---

## ID-003: Unsuccessful Login with Invalid Credentials

**Priority**: Medium
**Status**: Active
**Helper Functions**: `LoginPage.login(page, username, password)`, `LoginPage.errorMessage`

### Preconditions

- User is on the login page
- Application is reachable

### Test Steps

1. Navigate to the login page
2. Call `loginPage.login('problem_user', 'secret_sauce234')`
3. Verify the error message is displayed with the text: "Epic sadface: Username and password do not match any user in this service"

### Expected Results

- Login fails and the user remains on the login page
- An error message is shown containing the expected text

### Test Data

- Username: `problem_user`
- Password: `secret_sauce234`

---

- Test timeout is set to 300000ms (5 minutes)
- CF-001 (Modal Popup test) is commented out as it's verified in beforeEach
- All tests depend on modal popup being dismissed first
- Tests use helper functions from `/helpers/` folder for reusability and maintenance
- Helper functions are imported from `../../helpers/LoginPage` in the spec files