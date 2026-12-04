# CRM Automation

Production-style UI automation for SuiteCRM 7 using Node.js, Playwright, Cucumber, Gherkin BDD, Page Object Model, and Allure. The sample target is the public SuiteCRM demo at `https://demo.suiteondemand.com`.

The demo credentials (`will` / `will`) are published by SuiteCRM. The demo is shared and periodically refreshed. Scenarios only open and fill forms; they do not save records.

## Requirements

- Node.js 24 LTS
- npm
- Java 17 or newer for Allure Report 2

## Setup

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

Set `CRM_BASE_URL`, `CRM_USERNAME`, and `CRM_PASSWORD` in `.env` to use another SuiteCRM-compatible test instance. Do not commit credentials.

## Run tests and reports

```powershell
npm test
npm run test:smoke
npm run test:regression
npm run report:generate
npm run report:open
```

The suite runs serially to avoid competing sessions on the shared demo. Each run clears its previous generated artifacts. Failed scenarios attach screenshots and retain Playwright traces and videos. Successful scenario videos are removed after the run.

## Framework layout

- `features/`: login, lead, customer, and opportunity Gherkin scenarios
- `step-definitions/`: Cucumber step implementations
- `pages/`: LoginPage, DashboardPage, LeadPage, CustomerPage, and OpportunityPage
- `support/`: Cucumber World and Before/After browser lifecycle hooks
- `test-data/`: public demo credentials and form data
- `config/`: Cucumber and environment configuration
- `reports/`, `screenshots/`, `traces/`, `videos/`: reports and failure artifacts
- `.github/workflows/crm-automation.yml`: CI workflow (stored at the repository root)

Customers are represented by SuiteCRM Accounts. The GitHub Actions workflow runs the scenarios on Chromium and uploads Allure and failure artifacts.
