class CustomerPage {
  constructor(page) {
    this.page = page;
    this.formHeading = page.getByRole('heading', { name: 'CREATE', exact: true });
    this.accountNameInput = page.locator('#name');
    this.accountTypeSelect = page.locator('#account_type');
  }

  async fillCustomer(customer) {
    await this.accountNameInput.fill(customer.name);
    await this.accountTypeSelect.selectOption({ label: customer.type });
  }
}

module.exports = CustomerPage;
