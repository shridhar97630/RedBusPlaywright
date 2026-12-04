const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');
const records = require('../test-data/records.json');

Given('I am signed in to the CRM', async function () {
  await this.pages.login.open();
  await this.pages.login.signIn(this.parameters.username, this.parameters.password);
  await this.pages.dashboard.welcomeHeading.waitFor({ state: 'visible' });
});

When('I open the lead creation form', async function () {
  await this.pages.dashboard.openModule('Leads');
  await this.pages.lead.formHeading.waitFor({ state: 'visible' });
});

When('I enter the sample lead details', async function () {
  await this.pages.lead.fillLead(records.lead);
});

Then('the lead details are present in the form', async function () {
  assert.equal(await this.pages.lead.firstNameInput.inputValue(), records.lead.firstName);
  assert.equal(await this.pages.lead.lastNameInput.inputValue(), records.lead.lastName);
  assert.equal(await this.pages.lead.emailInput.inputValue(), records.lead.email);
});

When('I open the customer creation form', async function () {
  await this.pages.dashboard.openModule('Customers');
  await this.pages.customer.formHeading.waitFor({ state: 'visible' });
});

When('I enter the sample customer details', async function () {
  await this.pages.customer.fillCustomer(records.customer);
});

Then('the customer details are present in the form', async function () {
  assert.equal(await this.pages.customer.accountNameInput.inputValue(), records.customer.name);
  assert.equal(
    await this.pages.customer.accountTypeSelect.inputValue(),
    records.customer.type,
  );
});

When('I open the opportunity creation form', async function () {
  await this.pages.dashboard.openModule('Opportunities');
  await this.pages.opportunity.formHeading.waitFor({ state: 'visible' });
});

When('I enter the sample opportunity details', async function () {
  await this.pages.opportunity.fillOpportunity(records.opportunity);
});

Then('the opportunity details are present in the form', async function () {
  assert.equal(
    await this.pages.opportunity.nameInput.inputValue(),
    records.opportunity.name,
  );
  assert.equal(
    await this.pages.opportunity.amountInput.inputValue(),
    records.opportunity.amount,
  );
  assert.equal(
    await this.pages.opportunity.typeSelect.inputValue(),
    records.opportunity.type,
  );
  assert.equal(
    await this.pages.opportunity.salesStageSelect.inputValue(),
    'Qualification',
  );
});
