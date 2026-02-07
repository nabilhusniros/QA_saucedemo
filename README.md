# QA SauceDemo Playwright Tests

This repo contains end-to-end UI tests for the SauceDemo site using Playwright.

This repo is still in progress. This is an in-progress learning project focused on automation.

## What This Project Covers
- Login flow validation
- Inventory page behaviors (menus, sorting, cart interactions)
- Reusable page helpers in the helper/ folder
- Test specs in the tests/ folder

## Project Structure
- helper/: Page helper classes for reusable actions and assertions
- tests/TestSuite/: Playwright test specs
- tests/Test-Cases/: Test case documentation
- bugs/: Bug reports found during testing
- playwright.config.js: Playwright configuration

## Running Tests
- All tests: `npx playwright test`
- A single spec: `npx playwright test tests/TestSuite/InventoryPage.spec.js`

## Reports
Playwright HTML reports are written to `playwright-report/`.

## Notes
- Tests use the standard SauceDemo users (for example, standard_user).
- Keep test data and selectors centralized in helper classes for maintainability.
