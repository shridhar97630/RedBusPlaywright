require('dotenv').config();

const demoUser = require('../test-data/users.json');
const baseUrl = process.env.CRM_BASE_URL || 'https://demo.suiteondemand.com';
const parsedBaseUrl = new URL(baseUrl);

if (!['http:', 'https:'].includes(parsedBaseUrl.protocol)) {
  throw new Error('CRM_BASE_URL must use HTTP or HTTPS.');
}

module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['support/**/*.js', 'step-definitions/**/*.js'],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'allure-cucumberjs/reporter',
    ],
    formatOptions: {
      resultsDir: 'reports/allure-results',
    },
    publishQuiet: true,
    parallel: 1,
    retry: 0,
    strict: true,
    worldParameters: {
      baseUrl: parsedBaseUrl.origin,
      username: process.env.CRM_USERNAME || demoUser.username,
      password: process.env.CRM_PASSWORD || demoUser.password,
      headless: process.env.HEADLESS !== 'false',
    },
  },
};
