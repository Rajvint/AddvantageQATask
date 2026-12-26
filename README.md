# DemoQA student registration tests

Playwright tests for the student registration form at
`https://demoqa.com/automation-practice-form`.

## Setup

```powershell
npm install
npx playwright install chromium
```

## Run the tests and view the report

```powershell
npm test
npm run test:report
```

The tests cover a successful submission using the sample data from the task and
rejection of a 9-digit mobile number. Form interactions and locators are kept in
`pages/StudentRegistrationPage.js` and shared by both tests. The HTML report is
written to `playwright-report/`.
