# DTD Web Test Automation

Automated UI tests for the Detect platform using **Playwright** and **TypeScript**.

---

## Table of Contents

- [Project Structure](#project-structure)
- [Setup](#setup)
- [Environment Variables](#environment-variables)
- [Running Tests](#running-tests)
- [Project Guidelines](#project-guidelines)
- [Contributing](#contributing)

---

## Project Structure

playwright-ts-project/
├─ pages/ # Page Object Model classes
├─ tests/ # Test specs
├─ node_modules/
├─ test-results/ # Test execution reports
├─ .env # Environment variables (not committed)
├─ playwright.config.ts
├─ package.json
├─ tsconfig.json
└─ README.md


---

## Setup

1. Clone the repo:
```bash
git clone https://github.com/ALICE-SaaS/dtd-web-test-automation.git
cd dtd-web-test-automation


Install dependencies:

npm install


Install Playwright browsers:

npx playwright install

Environment Variables

Create a .env file in the project root with your credentials:

APP_USERNAME=your_email@example.com
APP_PASSWORD=your_password
BASE_URL=https://detect-qa.navigate360.com


Important: .env is in .gitignore and should never be committed.

Running Tests

Run all tests (headless):

npx playwright test


Run tests in headed mode (see the browser):

npx playwright test --headed


Run a specific test file:

npx playwright test tests/DetectLogin.spec.ts


Open Playwright Test GUI:

npx playwright test --ui

Project Guidelines

Tests are written using Page Object Model (POM) for maintainability.

Keep selectors inside pages/ classes.

Test files live inside tests/.

Use environment variables for credentials and URLs.

Always run tests in headed mode while developing to debug selectors.

Contributing

Create a branch for your feature/fix:

git checkout -b feature/my-new-test


Make your changes, commit, and push:

git add .
git commit -m "Add new test"
git push origin feature/my-new-test


Open a Pull Request on GitHub.
