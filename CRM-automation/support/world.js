const { World, setWorldConstructor } = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const LeadPage = require('../pages/LeadPage');
const CustomerPage = require('../pages/CustomerPage');
const OpportunityPage = require('../pages/OpportunityPage');

class CrmWorld extends World {
  setPageObjects(page) {
    this.page = page;
    this.pages = Object.freeze({
      login: new LoginPage(page, this.parameters.baseUrl),
      dashboard: new DashboardPage(page, this.parameters.baseUrl),
      lead: new LeadPage(page),
      customer: new CustomerPage(page),
      opportunity: new OpportunityPage(page),
    });
  }
}

setWorldConstructor(CrmWorld);
