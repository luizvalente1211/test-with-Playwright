# E2E Tests with Playwright

This directory contains end-to-end tests for the Smart To-Do List application using Playwright and the Page Object Model (POM) pattern.

## Structure

- `pages/` - Page Object classes encapsulating page interactions
- `tests/` - Test specifications using the page objects

## Setup

1. Ensure the application is running:
   ```bash
   cd ../app
   docker-compose up --build
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests: `npm test`
- Run tests in headed mode (see browser): `npm run test:headed`
- Open Playwright UI: `npm run test:ui`
- View test report: `npm run report`

## Test Coverage

The tests cover:
- Loading the main page
- Creating manual tasks
- Toggling task completion
- Deleting tasks
- Presence of AI generator form

## Notes

- Tests assume the app is running on `http://localhost:3000`
- AI generation tests are not included as they require an OpenRouter API key
- For CI/CD, consider adding webServer configuration in `playwright.config.ts` to start the app automatically