const MODULES = Object.freeze({
  Leads: 'Leads',
  Customers: 'Accounts',
  Opportunities: 'Opportunities',
});

class DashboardPage {
  constructor(page, baseUrl) {
    this.page = page;
    this.baseUrl = baseUrl;
    this.welcomeHeading = page.getByRole('heading', {
      name: 'Welcome to the SuiteCRM 7 Demo',
      exact: true,
    });
  }

  async openModule(moduleName) {
    const module = MODULES[moduleName];
    if (!module) {
      throw new Error(`Unsupported CRM module: ${moduleName}`);
    }

    const url = new URL('/index.php', this.baseUrl);
    url.searchParams.set('module', module);
    url.searchParams.set('action', 'EditView');
    await this.page.goto(url.toString());
  }
}

module.exports = DashboardPage;
