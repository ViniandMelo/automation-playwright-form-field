# Playwright Automation

This is an end-to-end (e2e) test automation project using Playwright to test forms on a practice website.

## Description

The project contains a simple test that navigates to the [Practice Automation](https://practice-automation.com/) website, fills out a form fields form, and submits it.

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd playwright-automation
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Running Tests

To run tests in headless mode (default):
```
npx playwright test
```

To run tests with the Playwright UI:
```
npx playwright test --ui
```

To run a specific test:
```
npx playwright test tests/e2e.spec.js
```

## Reports

After running tests, you can view the HTML report:
```
npx playwright show-report
```

## Configuration

Playwright configuration is in `playwright.config.js`. You can adjust browsers, retries, etc., as needed.

## Project Structure

- `tests/`: Contains test files
- `playwright-report/`: Reports generated after tests
- `test-results/`: Test results

## Contributing

Feel free to contribute with improvements or new tests.