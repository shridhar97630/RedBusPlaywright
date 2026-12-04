const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');

Given('the CRM login page is open', async function () {
  await this.pages.login.open();
});

When('I sign in with valid CRM credentials', async function () {
  await this.pages.login.signIn(this.parameters.username, this.parameters.password);
});

When('I sign in with an invalid password', async function () {
  await this.pages.login.signIn(this.parameters.username, 'invalid-password');
});

Then('the CRM dashboard is displayed', async function () {
  await this.pages.dashboard.welcomeHeading.waitFor({ state: 'visible' });
  assert.match(this.page.url(), /module=Home&action=Demo/);
});

Then('the CRM login error is displayed', async function () {
  await this.pages.login.errorMessage.waitFor({ state: 'visible' });
  assert.match(
    await this.pages.login.errorMessage.innerText(),
    /valid username and password/i,
  );
});
