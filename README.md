# Playwright OrangeHRM Automation Framework

## Overview

This project is a production-style UI automation framework developed using:

* Playwright
* TypeScript
* Page Object Model (POM)
* Data Driven Testing (DDT)
* Excel (.xlsx) Test Data Source
* Playwright HTML Reporting

The framework validates OrangeHRM login functionality using multiple datasets maintained in an Excel file.

---

## Framework Features

* Page Object Model (POM) implementation
* Excel-based Data Driven Testing
* Reusable Base Page architecture
* HTML Reporting
* Screenshot capture on failure
* Video recording on failure
* Trace collection on failure
* Git-friendly project structure
* Cross-platform execution support

---

## Project Structure

```text
PlaywrightOrangeHRM
│
├── pages
│   ├── BasePage.ts
│   └── LoginPage.ts
│
├── utils
│   └── ExcelUtil.ts
│
├── tests
│   └── login.spec.ts
│
├── test-data
│   └── testData.xlsx
│
├── playwright.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
└── README.md
```

---

## Test Scenarios

The login test reads data from Excel and executes the following scenarios:

| Username  | Password | Expected Result |
| --------- | -------- | --------------- |
| Admin     | admin123 | Valid           |
| Admin     | wrong123 | Invalid         |
| WrongUser | admin123 | Invalid         |
| Test123   | Test123  | Invalid         |

---

## Prerequisites

The following software should be installed:

### Node.js

Recommended Version:

```bash
node -v
```

Node.js v18 or later is recommended.

---

## Setup Instructions

### Clone Repository

```bash
git clone <https://github.com/manojmadd/PlayWrightOrangeHRMLogin>
cd PlaywrightOrangeHRM
```

### Install Dependencies

```bash
npm install
```

### Install Playwright Browsers

```bash
npx playwright install
```

---

## Execute Tests

Run complete suite:

```bash
npx playwright test
```

Run login test only:

```bash
npx playwright test tests/login.spec.ts
```

Run in headed mode:

```bash
npx playwright test tests/login.spec.ts --headed
```

---

## View HTML Report

After execution:

```bash
npx playwright show-report
```

The report includes:

* Test execution summary
* Pass/Fail status
* Screenshots on failure
* Videos on failure
* Trace files on failure

---

## Data Driven Testing

Test data is maintained in:

```text
test-data/testData.xlsx
```

To add a new test scenario:

1. Open testData.xlsx
2. Add a new row
3. Save the file
4. Execute the test suite

No code changes are required.

---

## Design Pattern

### BasePage

Contains common reusable methods used across application pages.

### LoginPage

Contains:

* Page locators
* Login actions
* Login validations

### ExcelUtil

Responsible for:

* Reading Excel files
* Converting Excel data into JSON format
* Supplying data to Playwright test cases

---

## Reporting Strategy

The framework uses Playwright's built-in HTML Reporter.

Reasons:

* Native Playwright support
* Minimal setup
* Rich execution reports
* Screenshots, videos and traces included
* No third-party reporting dependency required

For this assessment, Playwright HTML Report is preferred over Extent Reports because it is lightweight, stable and fully integrated with Playwright.

---

## Notes

After cloning the repository, the reviewer only needs to execute:

```bash
npm install
npx playwright install
npx playwright test
npx playwright show-report
```

No code changes are required.

No environment configuration is required.

No path modifications are required.

The framework is ready to execute after dependency installation.
